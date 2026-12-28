// Horizon Engine — Lightning-Fast Chess Engine (Web Worker & Node.js)
// Uses 64-square Int8Array, Negamax Alpha-Beta, Quiescence Search, MVV-LVA, Zobrist Hashing & PST

const EMPTY = 0;
const WP = 1, WN = 2, WB = 3, WR = 4, WQ = 5, WK = 6;
const BP = -1, BN = -2, BB = -3, BR = -4, BQ = -5, BK = -6;

const PIECE_VALUES = [0, 100, 320, 330, 500, 900, 20000];

// Piece-Square Tables (from White's perspective, index 0 = a8, 63 = h1)
const PST_P = [
   0,  0,  0,  0,  0,  0,  0,  0,
  50, 50, 50, 50, 50, 50, 50, 50,
  10, 10, 20, 30, 30, 20, 10, 10,
   5,  5, 10, 25, 25, 10,  5,  5,
   0,  0,  0, 20, 20,  0,  0,  0,
   5, -5,-10,  0,  0,-10, -5,  5,
   5, 10, 10,-20,-20, 10, 10,  5,
   0,  0,  0,  0,  0,  0,  0,  0
];

const PST_N = [
  -50,-40,-30,-30,-30,-30,-40,-50,
  -40,-20,  0,  0,  0,  0,-20,-40,
  -30,  0, 10, 15, 15, 10,  0,-30,
  -30,  5, 15, 20, 20, 15,  5,-30,
  -30,  0, 15, 20, 20, 15,  0,-30,
  -30,  5, 10, 15, 15, 10,  5,-30,
  -40,-20,  0,  5,  5,  0,-20,-40,
  -50,-40,-30,-30,-30,-30,-40,-50
];

const PST_B = [
  -20,-10,-10,-10,-10,-10,-10,-20,
  -10,  0,  0,  0,  0,  0,  0,-10,
  -10,  0,  5, 10, 10,  5,  0,-10,
  -10,  5,  5, 10, 10,  5,  5,-10,
  -10,  0, 10, 10, 10, 10,  0,-10,
  -10, 10, 10, 10, 10, 10, 10,-10,
  -10,  5,  0,  0,  0,  0,  5,-10,
  -20,-10,-10,-10,-10,-10,-10,-20
];

const PST_R = [
   0,  0,  0,  0,  0,  0,  0,  0,
   5, 10, 10, 10, 10, 10, 10,  5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
   0,  0,  0,  5,  5,  0,  0,  0
];

const PST_Q = [
  -20,-10,-10, -5, -5,-10,-10,-20,
  -10,  0,  0,  0,  0,  0,  0,-10,
  -10,  0,  5,  5,  5,  5,  0,-10,
   -5,  0,  5,  5,  5,  5,  0, -5,
    0,  0,  5,  5,  5,  5,  0, -5,
  -10,  5,  5,  5,  5,  5,  0,-10,
  -10,  0,  5,  0,  0,  0,  0,-10,
  -20,-10,-10, -5, -5,-10,-10,-20
];

const PST_K = [
  -30,-40,-40,-50,-50,-40,-40,-30,
  -30,-40,-40,-50,-50,-40,-40,-30,
  -30,-40,-40,-50,-50,-40,-40,-30,
  -30,-40,-40,-50,-50,-40,-40,-30,
  -20,-30,-30,-40,-40,-30,-30,-20,
  -10,-20,-20,-20,-20,-20,-20,-10,
   20, 20,  0,  0,  0,  0, 20, 20,
   20, 30, 10,  0,  0, 10, 30, 20
];

const PST = [null, PST_P, PST_N, PST_B, PST_R, PST_Q, PST_K];

// Zobrist Hashing
const ZOBRIST_PIECES = new Uint32Array(13 * 64 * 2); // 64-bit split into two 32-bit ints
const ZOBRIST_SIDE = new Uint32Array(2);
const ZOBRIST_CASTLE = new Uint32Array(16 * 2);
const ZOBRIST_EP = new Uint32Array(64 * 2);

(function initZobrist() {
  let seed = 0x9e3779b9;
  const rand32 = () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return seed >>> 0;
  };
  for (let i = 0; i < ZOBRIST_PIECES.length; i++) ZOBRIST_PIECES[i] = rand32();
  ZOBRIST_SIDE[0] = rand32(); ZOBRIST_SIDE[1] = rand32();
  for (let i = 0; i < ZOBRIST_CASTLE.length; i++) ZOBRIST_CASTLE[i] = rand32();
  for (let i = 0; i < ZOBRIST_EP.length; i++) ZOBRIST_EP[i] = rand32();
})();

// Transposition Table (1M entries)
const TT_SIZE = 1 << 20;
const TT_MASK = TT_SIZE - 1;
const ttHashHi = new Uint32Array(TT_SIZE);
const ttHashLo = new Uint32Array(TT_SIZE);
const ttDepth = new Int8Array(TT_SIZE);
const ttFlag = new Uint8Array(TT_SIZE); // 0: exact, 1: lower, 2: upper
const ttScore = new Int32Array(TT_SIZE);
const ttMove = new Int32Array(TT_SIZE);

const TT_EXACT = 0, TT_ALPHA = 1, TT_BETA = 2;

// Knight and King offsets
const KNIGHT_DR = [-2, -2, -1, -1, 1, 1, 2, 2];
const KNIGHT_DC = [-1, 1, -2, 2, -2, 2, -1, 1];
const KING_DR = [-1, -1, -1, 0, 0, 1, 1, 1];
const KING_DC = [-1, 0, 1, -1, 1, -1, 0, 1];
const BISHOP_DR = [-1, -1, 1, 1];
const BISHOP_DC = [-1, 1, -1, 1];
const ROOK_DR = [-1, 1, 0, 0];
const ROOK_DC = [0, 0, -1, 1];

// Move encoding: from (6 bits) | to (6 bits) << 6 | promo (4 bits) << 12 | flags (4 bits) << 16
// flags: 1 = ep, 2 = castle, 4 = double pawn push
function encodeMove(from, to, promo = 0, flags = 0) {
  return from | (to << 6) | (promo << 12) | (flags << 16);
}

function isSquareAttacked(board, sq, bySide) {
  const r = sq >> 3;
  const c = sq & 7;

  // Pawns
  const pawnDir = bySide === 1 ? 1 : -1; // If white attacks, white pawns are below (r + 1)
  const pr = r + pawnDir;
  if (pr >= 0 && pr < 8) {
    if (c > 0 && board[(pr << 3) | (c - 1)] === bySide * WP) return true;
    if (c < 7 && board[(pr << 3) | (c + 1)] === bySide * WP) return true;
  }

  // Knights
  const knight = bySide * WN;
  for (let i = 0; i < 8; i++) {
    const nr = r + KNIGHT_DR[i], nc = c + KNIGHT_DC[i];
    if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && board[(nr << 3) | nc] === knight) return true;
  }

  // Kings
  const king = bySide * WK;
  for (let i = 0; i < 8; i++) {
    const kr = r + KING_DR[i], kc = c + KING_DC[i];
    if (kr >= 0 && kr < 8 && kc >= 0 && kc < 8 && board[(kr << 3) | kc] === king) return true;
  }

  // Bishops / Queens
  const bishop = bySide * WB, queen = bySide * WQ;
  for (let i = 0; i < 4; i++) {
    let nr = r + BISHOP_DR[i], nc = c + BISHOP_DC[i];
    while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
      const p = board[(nr << 3) | nc];
      if (p !== 0) {
        if (p === bishop || p === queen) return true;
        break;
      }
      nr += BISHOP_DR[i]; nc += BISHOP_DC[i];
    }
  }

  // Rooks / Queens
  const rook = bySide * WR;
  for (let i = 0; i < 4; i++) {
    let nr = r + ROOK_DR[i], nc = c + ROOK_DC[i];
    while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
      const p = board[(nr << 3) | nc];
      if (p !== 0) {
        if (p === rook || p === queen) return true;
        break;
      }
      nr += ROOK_DR[i]; nc += ROOK_DC[i];
    }
  }

  return false;
}

function findKing(board, side) {
  const k = side * WK;
  for (let i = 0; i < 64; i++) {
    if (board[i] === k) return i;
  }
  return -1;
}

function generatePseudoMoves(board, side, castle, ep, capturesOnly = false) {
  const moves = [];
  const forward = side === 1 ? -1 : 1;
  const startRow = side === 1 ? 6 : 1;
  const promoRow = side === 1 ? 0 : 7;

  for (let sq = 0; sq < 64; sq++) {
    const p = board[sq];
    if (p === 0 || (p > 0 ? 1 : -1) !== side) continue;
    const type = Math.abs(p);
    const r = sq >> 3, c = sq & 7;

    if (type === WP) {
      const nr = r + forward;
      if (nr >= 0 && nr < 8) {
        // Push
        if (!capturesOnly) {
          const to = (nr << 3) | c;
          if (board[to] === 0) {
            if (nr === promoRow) {
              moves.push(encodeMove(sq, to, WQ), encodeMove(sq, to, WR), encodeMove(sq, to, WB), encodeMove(sq, to, WN));
            } else {
              moves.push(encodeMove(sq, to));
              if (r === startRow) {
                const to2 = ((r + forward * 2) << 3) | c;
                if (board[to2] === 0) moves.push(encodeMove(sq, to2, 0, 4));
              }
            }
          }
        }
        // Captures
        for (const dc of [-1, 1]) {
          const nc = c + dc;
          if (nc >= 0 && nc < 8) {
            const to = (nr << 3) | nc;
            const target = board[to];
            if (target !== 0 && (target > 0 ? 1 : -1) !== side) {
              if (nr === promoRow) {
                moves.push(encodeMove(sq, to, WQ), encodeMove(sq, to, WR), encodeMove(sq, to, WB), encodeMove(sq, to, WN));
              } else {
                moves.push(encodeMove(sq, to));
              }
            } else if (to === ep) {
              moves.push(encodeMove(sq, to, 0, 1));
            }
          }
        }
      }
    } else if (type === WN) {
      for (let i = 0; i < 8; i++) {
        const nr = r + KNIGHT_DR[i], nc = c + KNIGHT_DC[i];
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const to = (nr << 3) | nc;
          const target = board[to];
          if (target === 0) {
            if (!capturesOnly) moves.push(encodeMove(sq, to));
          } else if ((target > 0 ? 1 : -1) !== side) {
            moves.push(encodeMove(sq, to));
          }
        }
      }
    } else if (type === WK) {
      for (let i = 0; i < 8; i++) {
        const nr = r + KING_DR[i], nc = c + KING_DC[i];
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const to = (nr << 3) | nc;
          const target = board[to];
          if (target === 0) {
            if (!capturesOnly) moves.push(encodeMove(sq, to));
          } else if ((target > 0 ? 1 : -1) !== side) {
            moves.push(encodeMove(sq, to));
          }
        }
      }
      // Castling
      if (!capturesOnly && !isSquareAttacked(board, sq, -side)) {
        if (side === 1) {
          if ((castle & 1) && board[61] === 0 && board[62] === 0 && !isSquareAttacked(board, 61, -1) && !isSquareAttacked(board, 62, -1)) {
            moves.push(encodeMove(60, 62, 0, 2));
          }
          if ((castle & 2) && board[59] === 0 && board[58] === 0 && board[57] === 0 && !isSquareAttacked(board, 59, -1) && !isSquareAttacked(board, 58, -1)) {
            moves.push(encodeMove(60, 58, 0, 2));
          }
        } else {
          if ((castle & 4) && board[5] === 0 && board[6] === 0 && !isSquareAttacked(board, 5, 1) && !isSquareAttacked(board, 6, 1)) {
            moves.push(encodeMove(4, 6, 0, 2));
          }
          if ((castle & 8) && board[3] === 0 && board[2] === 0 && board[1] === 0 && !isSquareAttacked(board, 3, 1) && !isSquareAttacked(board, 2, 1)) {
            moves.push(encodeMove(4, 2, 0, 2));
          }
        }
      }
    } else {
      // Sliding pieces
      const drs = type === WB ? BISHOP_DR : type === WR ? ROOK_DR : KING_DR;
      const dcs = type === WB ? BISHOP_DC : type === WR ? ROOK_DC : KING_DC;
      const dirs = type === WQ ? 8 : 4;
      for (let i = 0; i < dirs; i++) {
        let nr = r + drs[i], nc = c + dcs[i];
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const to = (nr << 3) | nc;
          const target = board[to];
          if (target === 0) {
            if (!capturesOnly) moves.push(encodeMove(sq, to));
          } else {
            if ((target > 0 ? 1 : -1) !== side) moves.push(encodeMove(sq, to));
            break;
          }
          nr += drs[i]; nc += dcs[i];
        }
      }
    }
  }
  return moves;
}

function makeMove(board, move, side, castle, ep) {
  const from = move & 63;
  const to = (move >> 6) & 63;
  const promo = (move >> 12) & 15;
  const flags = (move >> 16) & 15;

  const piece = board[from];
  const captured = board[to];
  let newCastle = castle;
  let newEp = -1;

  board[to] = promo ? side * promo : piece;
  board[from] = 0;

  let epCapturedSq = -1;
  if (flags === 1) { // En passant
    epCapturedSq = to + (side === 1 ? 8 : -8);
    board[epCapturedSq] = 0;
  } else if (flags === 2) { // Castle
    if (to === 62) { board[61] = board[63]; board[63] = 0; }
    else if (to === 58) { board[59] = board[56]; board[56] = 0; }
    else if (to === 6) { board[5] = board[7]; board[7] = 0; }
    else if (to === 2) { board[3] = board[0]; board[0] = 0; }
  } else if (flags === 4) { // Double pawn push
    newEp = (from + to) >> 1;
  }

  // Update castling rights
  if (from === 60 || to === 60) newCastle &= ~3;
  if (from === 63 || to === 63) newCastle &= ~1;
  if (from === 56 || to === 56) newCastle &= ~2;
  if (from === 4 || to === 4) newCastle &= ~12;
  if (from === 7 || to === 7) newCastle &= ~4;
  if (from === 0 || to === 0) newCastle &= ~8;

  return { piece, captured, epCapturedSq, oldCastle: castle, oldEp: ep, newCastle, newEp };
}

function unmakeMove(board, move, side, undo) {
  const from = move & 63;
  const to = (move >> 6) & 63;
  const flags = (move >> 16) & 15;

  board[from] = undo.piece;
  board[to] = undo.captured;

  if (flags === 1) {
    board[undo.epCapturedSq] = -side * WP;
  } else if (flags === 2) {
    if (to === 62) { board[63] = board[61]; board[61] = 0; }
    else if (to === 58) { board[56] = board[59]; board[59] = 0; }
    else if (to === 6) { board[7] = board[5]; board[5] = 0; }
    else if (to === 2) { board[0] = board[3]; board[3] = 0; }
  }
}

function evaluate(board, side) {
  let score = 0;
  for (let sq = 0; sq < 64; sq++) {
    const p = board[sq];
    if (p === 0) continue;
    const type = Math.abs(p);
    const val = PIECE_VALUES[type];
    if (p > 0) {
      score += val + PST[type][sq];
    } else {
      const mirrorSq = sq ^ 56;
      score -= val + PST[type][mirrorSq];
    }
  }
  return side === 1 ? score : -score;
}

function computeHash(board, side, castle, ep) {
  let h0 = 0, h1 = 0;
  for (let sq = 0; sq < 64; sq++) {
    const p = board[sq];
    if (p !== 0) {
      const idx = ((p + 6) * 64 + sq) * 2;
      h0 ^= ZOBRIST_PIECES[idx];
      h1 ^= ZOBRIST_PIECES[idx + 1];
    }
  }
  if (side === -1) {
    h0 ^= ZOBRIST_SIDE[0];
    h1 ^= ZOBRIST_SIDE[1];
  }
  h0 ^= ZOBRIST_CASTLE[castle * 2];
  h1 ^= ZOBRIST_CASTLE[castle * 2 + 1];
  if (ep !== -1) {
    h0 ^= ZOBRIST_EP[ep * 2];
    h1 ^= ZOBRIST_EP[ep * 2 + 1];
  }
  return [h0 >>> 0, h1 >>> 0];
}

let nodes = 0;
let startTime = 0;
let timeLimit = 400;
let stopSearch = false;

function scoreMoves(board, moves, ttBestMove) {
  const scores = new Int32Array(moves.length);
  for (let i = 0; i < moves.length; i++) {
    const m = moves[i];
    if (m === ttBestMove) {
      scores[i] = 1000000;
      continue;
    }
    const to = (m >> 6) & 63;
    const from = m & 63;
    const promo = (m >> 12) & 15;
    const cap = board[to];
    if (cap !== 0) {
      scores[i] = 100000 + PIECE_VALUES[Math.abs(cap)] * 10 - PIECE_VALUES[Math.abs(board[from])];
    } else if (promo) {
      scores[i] = 90000 + PIECE_VALUES[promo];
    }
  }
  return scores;
}

function pickMove(moves, scores, startIdx) {
  let bestIdx = startIdx;
  let bestScore = scores[startIdx];
  for (let i = startIdx + 1; i < moves.length; i++) {
    if (scores[i] > bestScore) {
      bestScore = scores[i];
      bestIdx = i;
    }
  }
  if (bestIdx !== startIdx) {
    const tmpM = moves[startIdx]; moves[startIdx] = moves[bestIdx]; moves[bestIdx] = tmpM;
    const tmpS = scores[startIdx]; scores[startIdx] = scores[bestIdx]; scores[bestIdx] = tmpS;
  }
  return moves[startIdx];
}

function quiesce(board, side, castle, ep, alpha, beta) {
  nodes++;
  if ((nodes & 2047) === 0 && performance.now() - startTime > timeLimit) {
    stopSearch = true;
    return 0;
  }

  const standPat = evaluate(board, side);
  if (standPat >= beta) return beta;
  if (alpha < standPat) alpha = standPat;

  const moves = generatePseudoMoves(board, side, castle, ep, true);
  const scores = scoreMoves(board, moves, 0);

  for (let i = 0; i < moves.length; i++) {
    const m = pickMove(moves, scores, i);
    const undo = makeMove(board, m, side, castle, ep);
    const kSq = findKing(board, side);
    if (kSq !== -1 && isSquareAttacked(board, kSq, -side)) {
      unmakeMove(board, m, side, undo);
      continue;
    }
    const score = -quiesce(board, -side, undo.newCastle, undo.newEp, -beta, -alpha);
    unmakeMove(board, m, side, undo);
    if (stopSearch) return 0;
    if (score >= beta) return beta;
    if (score > alpha) alpha = score;
  }
  return alpha;
}

function alphaBeta(board, side, castle, ep, depth, alpha, beta, ply) {
  nodes++;
  if ((nodes & 2047) === 0 && performance.now() - startTime > timeLimit) {
    stopSearch = true;
    return 0;
  }

  const [h0, h1] = computeHash(board, side, castle, ep);
  const ttIdx = h0 & TT_MASK;
  let ttBestMove = 0;
  if (ttHashHi[ttIdx] === h1 && ttHashLo[ttIdx] === h0) {
    ttBestMove = ttMove[ttIdx];
    if (ttDepth[ttIdx] >= depth) {
      const flag = ttFlag[ttIdx];
      const sc = ttScore[ttIdx];
      if (flag === TT_EXACT) return sc;
      if (flag === TT_ALPHA && sc <= alpha) return alpha;
      if (flag === TT_BETA && sc >= beta) return beta;
    }
  }

  if (depth <= 0) {
    return quiesce(board, side, castle, ep, alpha, beta);
  }

  const moves = generatePseudoMoves(board, side, castle, ep, false);
  const scores = scoreMoves(board, moves, ttBestMove);

  let legalMoves = 0;
  let bestMove = 0;
  let origAlpha = alpha;

  for (let i = 0; i < moves.length; i++) {
    const m = pickMove(moves, scores, i);
    const undo = makeMove(board, m, side, castle, ep);
    const kSq = findKing(board, side);
    if (kSq !== -1 && isSquareAttacked(board, kSq, -side)) {
      unmakeMove(board, m, side, undo);
      continue;
    }
    legalMoves++;

    const score = -alphaBeta(board, -side, undo.newCastle, undo.newEp, depth - 1, -beta, -alpha, ply + 1);
    unmakeMove(board, m, side, undo);
    if (stopSearch) return 0;

    if (score >= beta) {
      ttHashHi[ttIdx] = h1; ttHashLo[ttIdx] = h0;
      ttDepth[ttIdx] = depth; ttFlag[ttIdx] = TT_BETA;
      ttScore[ttIdx] = beta; ttMove[ttIdx] = m;
      return beta;
    }
    if (score > alpha) {
      alpha = score;
      bestMove = m;
    }
  }

  if (legalMoves === 0) {
    const kSq = findKing(board, side);
    if (kSq !== -1 && isSquareAttacked(board, kSq, -side)) {
      return -50000 + ply; // Checkmate
    }
    return 0; // Stalemate
  }

  ttHashHi[ttIdx] = h1; ttHashLo[ttIdx] = h0;
  ttDepth[ttIdx] = depth;
  ttFlag[ttIdx] = alpha > origAlpha ? TT_EXACT : TT_ALPHA;
  ttScore[ttIdx] = alpha;
  ttMove[ttIdx] = bestMove;

  return alpha;
}

function searchBestMove(boardArr, side, castle, ep, maxTimeMs, maxDepth, avoidFrom = -1, avoidTo = -1) {
  const board = new Int8Array(boardArr);
  nodes = 0;
  startTime = performance.now();
  timeLimit = maxTimeMs || 400;
  stopSearch = false;

  let bestMove = 0;
  let bestScore = 0;

  for (let d = 1; d <= (maxDepth || 6); d++) {
    const score = alphaBeta(board, side, castle, ep, d, -100000, 100000, 0);
    if (stopSearch) break;
    const [h0, h1] = computeHash(board, side, castle, ep);
    const ttIdx = h0 & TT_MASK;
    if (ttHashHi[ttIdx] === h1 && ttHashLo[ttIdx] === h0 && ttMove[ttIdx] !== 0) {
      const candidate = ttMove[ttIdx];
      const cFrom = candidate & 63;
      const cTo = (candidate >> 6) & 63;
      // Avoid immediate back-and-forth shuffling unless it's a mate
      if (cFrom === avoidFrom && cTo === avoidTo && Math.abs(score) < 40000 && bestMove !== 0) {
        continue;
      }
      bestMove = candidate;
      bestScore = score;
    }
    if (Math.abs(score) > 40000) break; // Found forced mate
  }

  const elapsed = Math.max(1, Math.round(performance.now() - startTime));
  return {
    move: bestMove,
    from: bestMove & 63,
    to: (bestMove >> 6) & 63,
    promo: (bestMove >> 12) & 15,
    flags: (bestMove >> 16) & 15,
    score: bestScore,
    nodes,
    timeMs: elapsed,
    nps: Math.round((nodes / elapsed) * 1000)
  };
}

if (typeof self !== "undefined" && typeof self.postMessage === "function") {
  self.onmessage = function (e) {
    const { id, board, side, castle, ep, maxTimeMs, maxDepth, avoidFrom, avoidTo } = e.data;
    const result = searchBestMove(board, side, castle, ep, maxTimeMs, maxDepth, avoidFrom, avoidTo);
    self.postMessage({ id, ...result });
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { searchBestMove };
}
