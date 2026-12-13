// WebAssembly entry point for Patricia (https://github.com/Adam-Kulju/Patricia, MIT licence).
//
// A browser Web Worker has no threads (no SharedArrayBuffer on a plain GitHub Pages site), so this file
// replaces Patricia's threaded UCI loop with one function, patricia_cmd(line), that handles a single UCI
// command and runs a search to the end before returning. Output (info / bestmove lines) goes through
// printf, which the worker turns into messages. The search itself is Patricia's own code, unchanged.
//
// Commands: uci, isready, ucinewgame, setoption name <Hash|Skill_Level|MultiPV> value N,
//           position (fen ... | startpos) [moves ...], go [depth N | nodes N | movetime N | wtime/btime ...]
#include "uci.h"
#include <emscripten/emscripten.h>
#include <sstream>
#include <string>

static Position g_position;
static std::unique_ptr<ThreadInfo> g_info;
static const char *kStart = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

static void ensure_init() {
  if (g_info) return;
  g_info = std::make_unique<ThreadInfo>();
  init_LMR();
  init_bbs();
  resize_TT(16);  // 16 MB hash: enough for short searches, light on phone memory
  new_game(*g_info, TT);
  set_board(g_position, *g_info, kStart);
}

extern "C" EMSCRIPTEN_KEEPALIVE void patricia_cmd(const char *line) {
  ensure_init();
  ThreadInfo &ti = *g_info;
  std::istringstream in{std::string(line)};
  std::string command;
  in >> std::skipws >> command;

  if (command == "uci") {
    printf("id name Patricia 5.1\nid author Adam Kulju\n"
           "option name Hash type spin default 16 min 1 max 256\n"
           "option name MultiPV type spin default 1 min 1 max 5\n"
           "option name Skill_Level type spin default 21 min 1 max 21\n"
           "uciok\n");
  } else if (command == "isready") {
    printf("readyok\n");
  } else if (command == "ucinewgame") {
    new_game(ti, TT);
    set_board(g_position, ti, kStart);
  } else if (command == "setoption") {
    std::string name, word;
    int value = 0;
    in >> word >> name >> word >> value;  // setoption name <name> value <value>
    if (name == "Hash") {
      resize_TT(std::max(1, std::min(256, value)));
    } else if (name == "MultiPV") {
      ti.multipv = std::max(1, std::min(5, value));
    } else if (name == "Skill_Level") {  // same mapping as Patricia's own UCI loop
      if (value >= 21 || value < 1) {
        ti.is_human = false;
      } else {
        ti.is_human = true;
        ti.cp_loss = 120 - (skill_levels[value - 1] / 25);
      }
    }
  } else if (command == "position") {
    ti.game_ply = 6;
    std::string setup;
    in >> setup;
    if (setup == "fen") {
      std::string fen, part;
      for (int i = 0; i < 6 && in >> part; i++) fen += part + " ";
      set_board(g_position, ti, fen);
    } else {
      set_board(g_position, ti, kStart);
    }
    calculate(g_position);
    std::string has_moves, mv;
    if (in >> has_moves)
      while (in >> mv) {
        Move move = uci_to_internal(g_position, mv);
        ss_push(g_position, ti, move);
        make_move(g_position, move);
      }
  } else if (command == "go") {
    ti.start_time = std::chrono::steady_clock::now();
    ti.max_nodes_searched = UINT64_MAX / 2;
    ti.max_iter_depth = MaxSearchDepth;
    ti.max_time = INT32_MAX / 2;
    ti.opt_time = INT32_MAX / 2;
    int color = g_position.color, time = -1, inc = 0;
    std::string tok;
    while (in >> tok) {
      if (tok == "wtime" && color == Colors::White) in >> time;
      else if (tok == "btime" && color == Colors::Black) in >> time;
      else if (tok == "winc" && color == Colors::White) in >> inc;
      else if (tok == "binc" && color == Colors::Black) in >> inc;
      else if (tok == "nodes") { uint64_t n; in >> n; ti.max_nodes_searched = n; }
      else if (tok == "depth") { int d; in >> d; ti.max_iter_depth = d; }
      else if (tok == "movetime") { int t; in >> t; ti.max_time = std::max(2, t - 20); time = -1; }
    }
    if (time >= 0) {  // clock given: same split as Patricia's UCI loop
      time = std::max(2, time - 50);
      ti.max_time = time * 8 / 10;
      ti.opt_time = (time / 20 + inc) * 6 / 10;
    }
    if (ti.is_human) search_human(g_position, ti);   // prints bestmove itself
    else search_position(g_position, ti, TT);        // prints bestmove itself
    fflush(stdout);
  }
  fflush(stdout);
}

int main() { return 0; }
