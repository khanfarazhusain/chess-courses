"""The concept map of the unified course.

Each entry is one unified lesson, in teaching order. The order is the
prerequisite order: a lesson only relies on lessons above it.

  (slug, title, title_regex, content_regex, terms)

title_regex   matched against the source lesson title (strong signal)
content_regex matched against the source lesson SOURCE / WHAT IT SAYS / first
              section text (weak signal, used for puzzle and model-game
              lessons whose titles name a square, not an idea)
terms         the words this lesson introduces; used by the prerequisite
              check (a term may not be needed before the lesson that teaches it)

PARTS group the lessons. Lesson ids are U001.. in this order and are stable:
new lessons are appended to their part with a letter suffix, never renumbered.
"""

PARTS = [
    ("1", "The game and its rules"),
    ("2", "First checkmates"),
    ("3", "Material, safety and forcing moves"),
    ("4", "Tactical motifs"),
    ("5", "Combinations and checkmate patterns"),
    ("6", "The opening"),
    ("7", "Calculation and evaluation"),
    ("8", "Pieces and squares (positional play)"),
    ("9", "Pawn structure"),
    ("10", "Attack and defence"),
    ("11", "Middlegame planning"),
    ("12", "Endgames"),
    ("13", "The practical player: method, style, preparation and training"),
]

C = []


def part(p):
    global _P
    _P = p


def L(slug, title, tre=None, cre=None, terms=()):
    C.append(dict(part=_P, slug=slug, title=title, tre=tre, cre=cre, terms=list(terms)))


# ---------------------------------------------------------------- PART 1
part("1")
L("glossary", "First words: a glossary of every term in the course", None, None, [])
L("course-frame", "How this course is built and how to use it",
  r"how this course is built|^preamble|^chapter \d|^practical part|^end of file",
  None, [])
L("board", "The board, the pieces and the starting position",
  r"board, pieces|starting position", r"\bfiles?\b.*\branks?\b", ["file", "rank", "diagonal", "major piece", "minor piece", "small centre", "large centre"])
L("pawn-moves", "How the pawn moves and captures", r"how the pawn moves|pawns do not go backwards", None, ["blocked pawn"])
L("promotion", "Pawn promotion", r"^pawn promotion$", None, ["promotion", "promote"])
L("en-passant", "En passant", r"en passant", None, ["en passant"])
L("king-moves", "How the king moves, attacks and captures", r"how the king moves", None, [])
L("queen-moves", "How the queen, rook and bishop move", r"how the queen moves", None, [])
L("knight-moves", "How the knight moves and captures", r"how the knight moves", None, [])
L("check-mate", "Check, the three defences, and checkmate", r"^check, the three defences", None, ["check", "checkmate"])
L("castling", "Castling", r"^castling$", None, ["castling", "castle"])
L("stalemate-rule", "Stalemate and how not to throw away a win", r"stalemate - and how not", None, ["stalemate"])

# ---------------------------------------------------------------- PART 2
part("2")
L("kq-mate", "King and queen against king: the patterns and the shrinking box",
  r"king and queen mate|driving the king to the edge|king and queen: the shrinking box", None, ["box"])
L("kr-mate", "King and rook against king: box method and king method",
  r"king and rook mate|driving with the rook|slow rook method|rook and king:", None, [])
L("ladder-mate", "Two major pieces: the ladder (lawnmower) mate",
  r"two major pieces mate|lawnmower", None, ["ladder", "lawnmower"])
L("two-bishops-mate", "Two bishops against king", r"two bishops: the", None, [])
L("bn-mate", "Bishop and knight against king: the W manoeuvre", r"knight and bishop: the w", None, [])
L("opposition-basic", "The opposition: direct, distant, diagonal",
  r"rule of opposition|^direct opposition|distant opposition|diagonal and horizontal opposition|^the opposition$|the move decides the result", r"\bopposition\b", ["opposition"])

# ---------------------------------------------------------------- PART 3
part("3")
L("piece-values", "Piece values and the point system",
  r"piece values|the point system|board as lines of force", None, ["piece value", "point system"])
L("values-fail", "Where the point system fails: the value of a piece is its squares",
  r"where the point system fails|blocked piece is not a three-point|king has no price", None, [])
L("imbalances", "Material imbalances: minor pieces against rook, queen and more",
  r"two minor pieces beat|three minor pieces beat|material imbalance|queen and two knights|two pieces for a rook|queen for two pieces|two connected passed pawns beat a piece", None, ["imbalance"])
L("exchange-count", "Judging an exchange: attackers, defenders and the last recapture",
  r"judging an exchange|attacked twice, defended once|more guards than attackers|the exchange is not a trade|exchange is counted", None, ["attackers and defenders", "exchange"])
L("loose-pieces", "Loose pieces drop off: the unprotected-piece scan",
  r"loose pieces|unprotected piece|hanging pieces|insufficiently protected|mind unprotected|unprotected pieces, then|downside list|status of his piece|find the unprotected|win the unprotected|look for the unprotected",
  r"loose piece|unprotected piece|LPDO", ["loose piece", "unprotected", "LPDO"])
L("safety-check", "Safety first: read his move and check yours before you let go",
  r"safety first|safety before action|verify before you let go|check the move before you play|run the checklist|always look at their checks|check the winning move twice|check all checks, even in defence|check your own weakness before you take|counter tactics",
  r"blunder.?check|safety check", ["blunder check"])
L("forcing-moves", "Forcing moves: checks, captures and threats",
  r"checks, captures and threats|legal, forcing and sound|why forcing moves come first|prioritize the forcing move|forcing moves and sacrifices|tips for prioritising forcing",
  r"forcing move", ["forcing move", "threat"])

# ---------------------------------------------------------------- PART 4
part("4")
L("what-tactic", "What a tactic is, and why tactics decide games",
  r"what a tactic is|why tactics win|checkmate beats material|winning material on purpose|fresh eyes|awareness first|how to notice tactics|solving puzzles with the three|keeping your tactics sharp|abstract the key points|no clues in a real game|do not guess",
  None, ["tactic"])
L("double-attack", "The double attack: one move, two targets",
  r"double attack|two targets, one move|two threats from one move|one move, many threats|overwhelm him with threats|double threat",
  r"double attack", ["double attack"])
L("fork", "The fork: knight forks, check forks and triple forks",
  r"fork(?!s?:? the second)|forking piece|deliver the knight with a check", r"\bforks?\b", ["fork"])
L("pawn-fork", "The pawn fork", r"pawn forks?|second forker", r"pawn fork", ["pawn fork"])
L("pin", "The pin: absolute and relative",
  r"^pins, and why|^the pin: holding|pinned piece cannot run|the queen pins on any line|^the absolute pin|pin celebration|celebrate the pin|^pin and win",
  r"\bpin(ned|s)?\b", ["pin", "absolute pin", "relative pin"])
L("pin-exploit", "Exploiting a pin: add attackers, hit it with a pawn, torture it",
  r"killer pin|pin that needs a second|pins in practice|relative pin: torture|pin is a price|pin is a weakness|pin doubles|pin, then the double attack|one-way pressure|pin on the second rank|pin on f7|pins on the other side|double hat: passed pawn and pin|absolute pin makes the threat|mate threat on the pinned square|check that makes the pin|pin to put a rook|rook offer that pins|decoy that pins|quiet move that sets up the pin",
  None, [])
L("pin-defence", "Defending against pins: the pinned piece defends nothing, illusory and self-pins",
  r"pinned piece defends nothing|pin is not a guard|illusory pinned|break the relative pin|take the sting out of the pin|trap in a relative pin|prophylaxis against the pin|who can defend a pinned|self-pin|break your own pin|unpin the queen|when the queen is pinned|give the rook to unpin",
  None, ["pinned piece"])
L("double-cross-pin", "Double pins, cross pins and situational pins",
  r"double pin|cross pin|situational pin|test: seven positions on the pin", None, ["cross pin"])
L("skewer", "The skewer", r"skewer", r"\bskewer", ["skewer"])
L("xray", "The X-ray", r"x-ray|through your own piece|count the obstacles", r"x-ray", ["x-ray"])
L("discovered", "The discovered attack", r"discovered attack|move the curtain|unblock a piece", r"discovered attack", ["discovered attack"])
L("discovered-check", "Discovered check and double check",
  r"discovered check|double check", r"double check|discovered check", ["discovered check", "double check"])
L("windmill", "The windmill", r"windmill", r"windmill", ["windmill"])
L("remove-guard", "Removing the defender (removing the guard)",
  r"remove the guard|removing the defender|remove the key defender|remove the piece that does the work|deflection and removal|take the defender of the square|remove the defender with|capture that removes a guard|capture that takes a defender|takes the guard of|capture on g3 that removes",
  r"remov(e|ing) the (guard|defender)", ["remove the defender"])
L("deflection", "Deflection: force the defender off its duty",
  r"deflection|distraction|the guard that has to move|drag the defender|force away the guard|block the guard",
  r"deflect", ["deflection"])
L("decoy", "Decoy and attraction: bring him to the square you chose",
  r"decoy|attraction|lure", r"\bdecoy|attraction", ["decoy", "attraction"])
L("overload", "The overloaded defender",
  r"overload|one job too many|queen's duties|the piece that has to answer|use the queen's duties",
  r"overload", ["overloaded"])
L("interference", "Interference: put a piece in the way",
  r"interference|the piece in the way|interruption tactic|piece in the way is the tactic|block the defender's access",
  r"interfer", ["interference"])
L("clearance", "Clearance and square vacation",
  r"clearance|square vacation|clearing the road|clear the square|empty the square", r"clearance|vacat", ["clearance"])
L("intermediate", "The intermediate move (zwischenzug)",
  r"intermediate move|in-between move|do not recapture (automatically|too fast)|check in between", r"intermediate move|zwischenzug|in-between", ["intermediate move", "zwischenzug"])
L("desperado", "The desperado", r"desperado", None, ["desperado"])
L("counter-threat", "The counter-threat: answer with a bigger threat",
  r"counter threat|answer a threat with a bigger|ignore the threat, punish", None, ["counter-threat"])
L("trapped-piece", "Trapping a piece",
  r"trap a piece|trapped piece|trapping a piece|net around a piece|trap the queen|hunt the queen|skewer that traps|last move can trap|prisoner bishop|piece with no square",
  r"trapped", ["trapped piece"])
L("undermining", "Undermining", r"undermin|queen that undercut", None, ["undermining"])
L("annihilation", "Annihilation and throwing a bomb",
  r"annihilation|throwing a bomb|destroy the piece in the way", None, [])
L("back-rank", "The back rank", r"back.rank|corridor mate|rank he forgot", r"back.rank", ["back rank"])
L("promotion-tactics", "Promotion tactics: help the pawn home",
  r"promotion as a tactic|promotion tactics|make the pawn a passer|free the passed pawn|passer and the rook|passer and the sacrifice|pawn that queens|queen check that promotes|move that queens|pawn on the seventh and the deflection|test: promotion",
  None, [])
L("underpromotion", "Under-promotion: which piece to make",
  r"under-promotion|underpromotion", r"under-?promot", ["under-promotion"])
L("quiet-move", "The quiet move: no check, no capture, no mercy",
  r"quiet move|quiet killer|when a quiet move wins|quiet locking|quiet threat|quiet knight|quiet mate|quiet move that takes|no calculation needed",
  r"quiet move", ["quiet move"])
L("zugzwang", "Zugzwang", r"zugzwang|the move that has to be made|the waiting move|wait with a useful move", r"zugzwang", ["zugzwang"])
L("blockade-tactic", "Blocking and blockade as a tactic",
  r"^the blockade$|blockade his defence|^blocking:|lift the blockade|rook check that lifts the blockade", None, ["blockade"])
L("drawing-tactics", "Saving lost games: stalemate tricks and perpetual check",
  r"saving a lost game|perpetual check|drawing combination|stalemate as a tool|^stalemate$|watch the stalemate square|seesaw of checks",
  r"perpetual|stalemate", ["perpetual check"])

# ---------------------------------------------------------------- PART 5
part("5")
L("combination", "Combinations: chains of motifs, and the sacrifice that forces",
  r"combinations? (are|:)|what a combination is|no sacrifice needed|combine and win|win by force|sacrifice anything that forces|sacrifice must have a job|^the sacrifice$|multiple sacrifices|many motifs|hidden resources|count the replies before you give",
  r"combination", ["combination", "sacrifice"])
L("mating-net", "Building the mating net: take the escape squares",
  r"mating net|remove the escape squares|escape squares before|contain the king|mate by force|weave the|checkmate engineer|no escape squares|king lacking air|sacrifice, then support the mate|sacrifice that opens the mate",
  r"escape square|mating net", ["mating net", "escape square"])
L("mate-patterns", "Mating patterns: why named mates save time",
  r"mating patterns|learn the mating pattern", None, ["mating pattern"])
L("mate-smothered", "Smothered mate", r"smothered|suffocation", r"smothered", ["smothered mate"])
L("mate-arabian", "Arabian mate", r"arabian", None, [])
L("mate-anastasia", "Anastasia's mate", r"anastasia", None, [])
L("mate-anson", "Anson's mate", r"anson", None, [])
L("mate-bannister", "Bannister's mate", r"bannister", None, [])
L("mate-blackburne", "Blackburne's mate", r"blackburne", None, [])
L("mate-blindswine", "Blind swine mate (pigs on the seventh)", r"blind swine", None, [])
L("mate-boden", "Boden's mate", r"boden", None, [])
L("mate-corner", "The corner mate and the knight that mates", r"corner mate$|^the corner mate|knight delivers the mate", None, [])
L("mate-cozio", "Cozio's mate", r"cozio", None, [])
L("mate-damiano", "Damiano's mate", r"damiano", None, [])
L("mate-david", "David and Goliath mate, and pawn mates", r"david and goliath|pawn delivers the mate|f-pawn makes the mate|pawn takes and mates", None, [])
L("mate-epaulet", "Epaulette mate", r"epaulet", None, [])
L("mate-fool-scholar", "Fool's mate and Scholar's mate", r"fool's mate|scholar's mate", None, [])
L("mate-greco", "Greco's mate and the Greco pattern", r"greco", None, [])
L("mate-hook", "The hook mate", r"hook mate", None, [])
L("mate-killbox", "Kill box mate", r"kill box", None, [])
L("mate-legal", "Legal's trap and Legal's mate", r"legal's", None, [])
L("mate-lolli", "Lolli's mate", r"lolli", None, [])
L("mate-maxlange", "Max Lange's mate", r"max lange", None, [])
L("mate-mayet", "Mayet's mate", r"mayet", None, [])
L("mate-morphy", "Morphy's mate", r"morphy's mate", None, [])
L("mate-opera", "The Opera mate", r"opera mate|opera game: clear", None, [])
L("mate-pillsbury", "Pillsbury's mate", r"pillsbury", None, [])
L("mate-railroad", "The train (railroad) mate", r"train mate|railroad", None, [])
L("mate-reti", "Reti's mate", r"reti's mate", None, [])
L("mate-swallow", "Swallow's tail mate", r"swallow", None, [])
L("mate-triangle", "The triangle mate", r"triangle mate", None, [])
L("mate-vukovic", "Vukovic's mate", r"vukovic", None, [])
L("mate-fitted", "The fitted mate", r"fitted mate", None, [])
L("mate-staircase", "The staircase mate", r"staircase", None, [])
L("mate-crossbow", "The crossbow mate", r"crossbow", None, [])
L("mate-coffin", "The coffin mate", r"coffin", None, [])
L("mate-box", "The box mate", r"box mate", None, [])
L("mate-support", "The support mate and the common-square mate", r"support mate|common square mate", None, ["support mate"])
L("mate-xray", "The X-ray that becomes a mate", r"x-ray that becomes a mate", None, [])

# ---------------------------------------------------------------- PART 6
part("6")
L("principles-first", "Why principles come before memorisation, and how the rules are shortcuts",
  r"principles come before memorisation|model games beat memorisation|core principle needs many|limits of the principles|principles and metaphors|^why morphy|capablanca completes|three principles work together",
  None, ["principle"])
L("opening-order", "The order in your head: king safety, then the centre, then development",
  r"order in your head|king safety comes first|secure your base|opening tasks, the principles|strategic intent", None, ["king safety"])
L("development", "Development: what it really means and the development race",
  r"develop(ment)?|develop your pieces|sleeping army|knights before bishops", r"development lead|lead in development", ["development", "tempo"])
L("centre", "The centre: occupy it or control it from a distance",
  r"the centre: where|two ways to control the centre|put your pawns in the centre|centre handed over|centre is a pivot|passive play gives him the centre|mobile centre|pawn break that takes the centre|knocking out the e5",
  r"\bcent(re|er)\b", ["centre", "center"])
L("threats-opening", "Make threats: the move that costs him a move",
  r"make threats|gain a tempo|gaining tempo|tempo loss|take the outpost with tempo", r"\btempo\b", ["tempi"])
L("castling-when", "When and where to castle",
  r"which side to castle|castle before move ten|missed castle|castling into the attack|move that buys king safety|resources for king safety|manually arranging|trade-offs for your king|king without castling|rooks before the king|king safety in the middlegame|one pawn move before castling|castle first",
  r"castl", ["luft"])
L("early-queen", "Do not bring the queen out early",
  r"queen too early|queen on d5 wastes|dancing queen|queen e7|queen f6|queen on f6|queen g4|queen takes g2|queen d1|queen for two",
  None, [])
L("same-piece", "Do not move the same piece twice; do not waste tempi",
  r"same piece twice|moving the same knight back|too many pawn moves|pawn moves in the|one pawn move|old-fashioned move", None, [])
L("checks-open-lines", "Checks and open lines in the opening: two things not to do",
  r"checks and open lines in the opening|do not open the centre while your king|bishop b5 check", None, [])
L("rooks-connect", "Connect the rooks: the end of the opening",
  r"connect (the|your) rooks|connected rooks|rooks connected|good squares for the rooks and the queen", r"connect(ed)? the rooks", ["connected rooks"])
L("king-centre-punish", "When he does not castle: keep his king in the centre and hunt it",
  r"does not castle|king in the cent|hunt the king|attack the king before he castles|king'?s gambit with the king|walking king|king walks|king on f[28]|king stays on e1|king cut off|king locked in|king without a home|king to hunt|fire storm|king'?s gambit|evans gambit|king e8",
  r"king in the cent(re|er)", ["king in the centre"])
L("opening-exchanges", "Exchanges in the opening: equal captures and developed pieces",
  r"bishop takes c3|bishop on a5|the trade that|copycat", None, [])
L("pawn-grabbing", "Greed: pawn hunting and material before development",
  r"pawn hunting|greed|greedy|tactic that backfires|trap that backfires|unprotected rook|unprotected knight|a rook down|a knight down|knight odds",
  None, [])
L("gambits", "Gambits: pawns for development and open lines",
  r"gambit|fried liver|the gambit black needed", r"gambit", ["gambit"])
L("model-morphy", "Morphy's model games: punishing slow development",
  r"opera game|immortal game|published game|morphy defends|same pattern again|move that must be played|one move late|angles to the king|octopus knight",
  None, [])
L("opening-traps", "Opening traps", r"opening traps|three knights trap|delayed alapin trap|bullet trap|trap with a check", None, ["trap"])
L("repertoire", "Building a repertoire: tabiyas, plans and surprises",
  r"repertoire|theory-avoider|theory as a weapon|opening surprises|choose the opening your result|opening grip|opening imbalance|copying is a plan",
  None, ["tabiya", "repertoire"])
L("opening-light-dark", "Light and dark squares in the opening",
  r"light squares after|dark squares after|dark squares in the|light squares in the|dark squares on|opera game and the light|bishop b5 and the dark|knight c4 on the dark",
  None, [])
L("opening-pawn-structures", "Opening structures: what the pawn moves decide",
  r"pawn on the sixth|pawns on the sixth|losing d5|bishop inside the pawn|double pawns on c3|f5 against|f5 wrecks|g5 before|a6 instead of h6|bishop on c5 invites|pawn on d4|pawn on b4|knight on e4|knight on g5 and f7|bishop on f3 and h7|knight g4 against|queen takes g6|rook takes on d6|d5 against the bishop|g-file in the sicilian|berlin|bishop g5 and knight a4|exchange french|carlsbad with white|stonewall with white|stonewall a tempo|sicilian, and one|petrov|philidor|hypermodern|urusov|rousseau|sicre|f5 after knight",
  None, [])

# ---------------------------------------------------------------- PART 7
part("7")
L("calc-eval-one", "Calculation and evaluation are one skill",
  r"calculation and evaluation are one|calculation is awareness|evaluation is a shortcut|calculate like a human|what a variation is",
  None, ["calculation", "evaluation", "variation"])
L("calc-calm", "Do not panic: calculate", r"do not panic|panic", None, [])
L("calc-stakes", "Lower the stakes of your errors; know when the position is critical",
  r"lower the stakes|position is critical|do not spend time on irreversible|transitions are key moments|activate the protocol|key moment", r"critical position|key moment", ["critical moment"])
L("calc-visualise", "See the whole line in your head",
  r"whole line|visuali[sz]e|follow the forced line|see the lines without|calculate blind", None, ["visualisation"])
L("calc-patterns", "Use patterns you already know", r"patterns make calculation|use patterns you already|puzzles are a training ground", None, [])
L("calc-when-eval", "Evaluate at the right moment: quiet positions and the horizon",
  r"evaluate at the right|horizon|know when to stop calculating|judge the related|win material, then evaluate|dead end",
  r"quiet position|horizon", ["horizon"])
L("candidate-order", "The candidate order: checks, then captures, then threats",
  r"check every check|captures come second|look for the major threats|three golden checks|put every check on the list|when there are no checks|checks before the captures|check the free capture|force every check|every check in a row|checks are the heart|only two checks|three checks, one real|checks show you the truth|test every check|even the outrageous|do not reject the only check|check all checks|major threat|threats of mate come first|make a threat of mate|captures and the recapture|look past the opponent",
  r"checks, captures(,| and) (threats|attacks)", ["candidate move", "checks, captures and threats"])
L("best-check", "Choosing the best check, and drill bank A: positions opened by a check",
  r"best check|clearest check|most forcing check|first check is not|second check|check can make the next|one check is enough|one check can be enough|reject the checks|pick the check|order the checks|check first|check that|checks? on [a-h][1-8]|queen check|rook check|knight check|bishop check|pawn check|king check|run the attack with check",
  None, [])
L("spices", "The spices of a forcing move: what a forcing move must also gain",
  r"spice|ask what the forcing move gives|one move, two jobs|multi-purpose|one capture, two gains|one move can do two jobs|two jobs",
  r"\bspices?\b", ["spice"])
L("last-move", "The weakness of the last move",
  r"weakness of the last move|downside of the last move|keen observer|delayed weakness|new weakness creates", r"weakness of the last move", ["weakness of the last move"])
L("common-squares", "Common squares: the squares your pieces share",
  r"common square|shared square|team squares|square the rook and queen share|amplify the common|killer square|mutual square|batteries and the common",
  r"common square|shared square", ["common square"])
L("liberation", "Liberation: free the blocked piece",
  r"free the|liberation|frees|freeing a piece|the piece that leaves a square|pawn that frees|do not block your own piece|lift the lock|two squares freed",
  r"liberat", ["liberation"])
L("lock-king", "Lock the king: cages and locking moves",
  r"lock|cage|caged|keep the king in|do not unlock", r"\block(s|ed|ing)?\b|\bcage", ["lock", "cage"])
L("downsides", "Downsides and the differential: match his faults to your strengths",
  r"downsides|differential|matching engine|leverage his|look at all sides|start with a survey|only exploitable weaknesses|micro downsides|soft spots",
  r"downside", ["downside", "differential"])
L("targets-first", "Targets before moves; dream the final position first",
  r"targets before moves|dream the final|build the position, then calculate|prototype", None, ["target"])
L("opp-best", "Assume the opponent's best reply; play the opponent and his counterplay",
  r"assume the opponent|play the opponent, not|every answer still loses|one reply means one line|forced reply tells|in-effect clause|opponent'?s counter",
  None, [])
L("calc-depth-clock", "Choose the depth by the clock; know when to stop",
  r"depth by the clock|faster mate, watch the clock|take the shortest mate|most accurate win|take the most accurate|precision in a won", None, [])
L("calc-plan", "Calculate in service of the plan; positional calculation",
  r"in service of the plan|positional calculation|agenda rejects", None, [])
L("calc-learn", "Learn from the line that failed; debug the variation",
  r"learn from the line|debug the variation", None, [])
L("strong-better", "When you see a good move, look for a better one",
  r"look for a better one|look for a stronger", None, [])
L("calc-loop", "The calculation loop: few candidates, then try to break them",
  r"calculation loop|count only the logical|visualize one more move|calculation protocol|new opportunities on every half|calculate five|calculate, then see|find the forcing move in five|find the best move, then check",
  None, ["candidate"])
L("calc-capture-spices", "Captures that make weaknesses and open lines, and drill bank B: positions opened by a capture",
  r"capture can (create|make) the weakness|capture that|capture with|capture on|captures? (that|on)|take the pawn|take the key pawn|the rook that takes|the knight that takes|the bishop that takes|the queen that takes|knight takes on|open the file|opens the file|open the diagonal|open the line|opens a file|opened f-file|open the h-file|opens the h-file|opens the f-file|file with a pawn",
  None, [])
L("calc-sacrifice-lock", "Sacrifices that lock, drag and open: the queen and rook offers",
  r"gives itself|give the queen|rook offer|queen offer|queen sacrifice on|sacrifice that|the rook gives|give the piece, take the squares|dare to put|let the king walk|push the king into|bring the queen near|put the queen near|queen near the king",
  None, [])
L("calc-moves", "Drill bank C: positions opened by a quiet piece move",
  r"^the (queen|rook|knight|bishop|pawn|king) move to|^the castle on|^the (queen|rook|knight|bishop|pawn) (move|moves)",
  None, [])

# ---------------------------------------------------------------- PART 8
part("8")
L("well-placed", "The well-placed piece: five tests, and good and bad pieces",
  r"well-placed piece|good pieces and bad|sleeping pieces|spectator pieces|activate the|least active|improve the worst", r"well-placed", ["active piece"])
L("knight-rim", "Knights: the rim, rerouting and the octopus", r"knight on the rim|knight reroutes|knight on c4 against|route the knight|steinitz knight|knight on d4|kick the knight|dislodge the knight", None, [])
L("outposts", "Outposts: the knight's permanent home",
  r"outpost|best knight square|square no pawn can attack|entrench a knight|knight is the best blockader", r"outpost", ["outpost"])
L("bishop-vs-knight", "Bishop or knight? Open and closed positions",
  r"bishop or knight|bishop against knight|knights are better than bishops|bishop is stronger than the knight|trade the knight, improve|bishop two squares", r"bishop (against|v|versus) knight", [])
L("bishop-pair", "The bishop pair, and how to play against it",
  r"bishop pair|bishops love open|two bishops|collect the bishop|stretch his queenside with the bishops|fix the pair|spend the pair|hold the pair|the pair", r"bishop pair", ["bishop pair"])
L("bad-bishop", "Good and bad bishops: the bishop rule",
  r"bad bishop|colour of your pawns|bishop behind its own|bishop your pawns cannot|problem bishop|bishop still has a diagonal|bishop's graveyard|bishop that guards|keep the bishop|stonewall bishop|bishop with no opposite|bishop without a counterpart|chain that buys a bishop|which bishop lives|fianchetto bishop|bishop on h6 and|make room with the bishop|bishop trade|give the bishop|trade the bishop|trade the light|exchange the bad bishop|close the squares his bishop",
  r"bad bishop", ["bad bishop", "good bishop"])
L("colour-complex", "Colour complexes: weak squares of one colour",
  r"colou?r complex|colour game|colour domination|light squares do not|the colour the pawns|pawn for one colour|light-square weak|dark squares he left|probe the light|hit the light|take the light|for the light squares|light for dark|one colour",
  r"colou?r complex", ["colour complex"])
L("opposite-bishops", "Opposite-coloured bishops: attack in the middlegame, draw in the endgame",
  r"opposite.colou?red bishops|different-coloured bishops|opposite bishops|attack with the opposite", r"opposite.colou?red bishops", ["opposite-coloured bishops"])
L("rook-files", "Rooks on open and semi-open files; batteries; doubling",
  r"open or semi-open file|files and batteries|double your rooks|own the file|first to the file|rook trade that hands over|trade that opens a file|torch the backward pawn, not the file|battery", r"open file", ["open file", "semi-open file", "battery"])
L("seventh-rank", "The seventh rank", r"seventh rank|infiltrate|files lead to ranks", r"seventh rank", ["seventh rank"])
L("rook-lift", "Rook lifts and rook pivots", r"rook lift|pivot the rook|rook that joins the attack|rook move", None, ["rook lift"])
L("queen-place", "Where the queen belongs", r"queen belongs|keep the queen on the|queen to h3", None, [])
L("space", "Space: count the squares in his half; more space keep pieces",
  r"space|trap a piece with space", r"\bspace\b", ["space"])
L("restriction", "Restriction: take away the squares, not the pieces", r"restriction|move you cannot make|close one side", None, ["restriction"])
L("prophylaxis", "Prophylaxis: stop his plan before yours",
  r"prophylaxis|horror story|opponent's plan wrecks|wait for his break|let him commit|keep the tension", r"prophyla", ["prophylaxis"])
L("weakness-create", "Weaknesses: only exploitable ones count, and how to create them",
  r"create the weakness|weakness is only a weakness|weakness provocation|make his pawns move|provoke weaknesses|only exploitable|fix the target|fix his pawn|square the pawns do not cover|hole",
  r"weakness", ["weakness", "hole"])
L("two-weaknesses", "The principle of two weaknesses",
  r"two weaknesses|second weakness|second problem|second front|two downsides at once|count two downsides", r"two weaknesses", ["two weaknesses"])
L("exchanges-purpose", "Exchanges with a purpose; simplification",
  r"exchanges with a purpose|simplif|trade into|count what a queen trade|do not force the trade|slow trade|trade queens|cash the passed|trading|extra material: trade|less space: trade",
  r"simplif", ["simplification"])
L("exchange-sac", "The positional exchange sacrifice",
  r"exchange sacrifice|rook traded for a plan|give the exchange|sacrifice the exchange|exchange is paid|pay the exchange", r"exchange sacrifice", ["exchange sacrifice"])
L("positional-sac", "Positional sacrifices and positional gambits",
  r"positional (pawn )?sacrifice|positional gambit|positional queen|give a pawn|give the pawn|pawns a sacrifice buys|activity can pay", None, [])
L("initiative", "The initiative and tempo", r"initiative|tempi before you take", r"initiative", ["initiative"])

# ---------------------------------------------------------------- PART 9
part("9")
L("pawn-structure", "Pawn structure: the backbone", r"pawn structure: the backbone|structure outlives|a fixed structure|count what remains", None, ["pawn structure"])
L("pawn-push", "Pushing pawns: the power and the price",
  r"pushing pawns|pawn move cannot be taken back|every pawn push leaves|pawn move in front|pawns in front of your king|do not push|punish the pawn move|slow pawn move|pawn that takes squares|pawns near the king are attackers|let your pawns protect his king",
  None, [])
L("recapture-centre", "Recapture toward the centre", r"recapture toward|take with the pawn that keeps", None, [])
L("pawn-islands", "Pawn islands", r"pawn islands", r"pawn islands?", ["pawn island"])
L("doubled-pawns", "Doubled pawns", r"doubled? pawns?|double your pawns", r"doubled pawn", ["doubled pawn"])
L("isolated-pawn", "The isolated pawn and the IQP",
  r"isolated|iqp", r"isolated", ["isolated pawn", "IQP"])
L("backward-pawn", "Backward pawns and holes", r"backward pawn", r"backward pawn", ["backward pawn"])
L("passed-pawns", "Passed pawns: push them, stop them, blockade them",
  r"passed pawn|a pawn with nobody in front|passer|pawn two moves from queening|pawn that walks past|blockade before you take|keep the blockade|pawn you can blockade",
  r"passed pawn", ["passed pawn", "blockade"])
L("connected-passers", "Connected, distant and protected passed pawns", r"connected|distant, protected|pawns that connect", None, ["connected passed pawns"])
L("majorities", "Pawn majorities and the minority attack",
  r"majorit|minority attack|carlsbad", r"majority|minority attack", ["pawn majority", "minority attack"])
L("pawn-chains", "Pawn chains: play in the direction of the chain",
  r"pawn chain|direction of the pawn chain|chain his bishop", r"pawn chain", ["pawn chain"])
L("pawn-breaks", "Pawn breaks: name the break you can play",
  r"break|pawn that locks|push the pawn that opens|h4 pawn|h pawn opens|take the f5 and h5|take on a6|take on c5|take on b5|take on b6|thorn pawn|a pawn can hold the outpost|pawn on the sixth rank that takes",
  r"\bbreak\b", ["pawn break"])
L("open-closed-centre", "Open and closed centres", r"open and closed cent|open the centre when|fixed centre pays|static positions reward|open the other wing|symmetrical structure", None, [])
L("struct-maroczy", "The Maroczy bind and other binds",
  r"maroczy|bind", r"maroczy", ["bind"])
L("struct-stonewall", "The Stonewall", r"stonewall|stone wall", None, ["stonewall"])
L("struct-benoni", "The Benoni structures", r"benoni", None, [])
L("struct-caro-slav", "Caro-Kann and Slav structures", r"caro-kann|slav", None, [])
L("struct-french", "The French structure: the wall and the f5 break", r"french", None, [])
L("struct-sicilian", "Sicilian structures: Sveshnikov and Dragon", r"sveshnikov|dragon|sicilian", None, [])
L("struct-alekhine", "Provocative openings: the Alekhine Defence", r"alekhine defence|provocative hat", None, [])

# ---------------------------------------------------------------- PART 10
part("10")
L("attack-prepare", "Preparing the attack: weaknesses, pieces and the centre",
  r"preparing the attack|opening lines for the attack|flank attack is paid|centralise first, then attack|authorized to attack|attack, or neutralize|attack when you think|attacking is easier", None, ["attack"])
L("focal-squares", "Focal squares: build them, count them, cash them",
  r"focal square", r"focal square", ["focal square"])
L("no-trade-attack", "Do not trade while attacking, and regroup afterwards", r"do not trade while attacking", None, [])
L("queen-leads", "When attacking the king, the queen goes first and in front", r"queen goes first|queen joins", None, [])
L("attack-g7-h7", "Attacking g7, h7, f7 and h6", r"attacking (g7|h7|h6)|the bishop on h7|pawn at the corner|^the f pawn|f pawn at his king|f pawn to the end|x-ray on h7|bishop sacrifice on h7|defender of h2|soften h2|knight on e6|sacrifice the knight", None, [])
L("greek-gift", "The Greek gift", r"greek gift", r"greek gift|bxh7\+", ["Greek gift"])
L("pawn-shield", "Demolishing the pawn shield", r"fence|shield|tear down the pawns|icy winds|destroying the king|exposed king|sacrifices on the king", None, ["pawn shield"])
L("diagonal-death", "The diagonal of death", r"diagonal of death|diagonals of death|drilling the diagonal|long diagonal", None, [])
L("alekhine-gun", "Batteries on files: the Alekhine gun", r"alekhine gun|battery on the f-file|open the h file, then", None, [])
L("pawn-storm", "The pawn storm", r"pawn storm|play g4|h4 provocation|do not push g5", r"pawn storm", ["pawn storm"])
L("opposite-castling", "Opposite-side castling: whose attack comes first", r"opposite (castling|-side castling)|castle long|castling long|volcano", None, ["opposite-side castling"])
L("king-hunt", "The king hunt, the king walk and the king as an attacker", r"king chase|king walk|king as an attacker|king hunt|let the king walk", None, [])
L("queen-sac-attack", "The queen sacrifice", r"queen sacrifice|sacrifice the queen|queen sac", None, [])
L("tal-sac", "Sacrifices that remove obstacles; you do not have to accept them",
  r"tal hat|sacrifice removes|you do not have to take the sacrifice|wait for the move that makes the sacrifice|sacrifice that makes a weakness|sacrifice that locks", None, [])
L("flank-centre", "Answer a flank attack in the centre", r"flank attack|answer the attack where|kingside push with a centre|defend by attacking the pawns", None, [])
L("defence-worse", "Defending worse positions: activity, over-protection and the fortress band",
  r"defending when you are worse|iron hat|defend, over-protect|defend on the long|his focal square|pivot the rook between defence|welcoming committee|solid triangle|^the fortress|fortress against him", r"fortress", ["fortress"])
L("luft", "Luft: the escape square before the rooks leave", r"luft|back rank with air", r"\bluft\b", [])

# ---------------------------------------------------------------- PART 11
part("11")
L("plan-what", "What a plan is: the count of what each side can exploit",
  r"plan is the count|stable positions first|plan only where|each move serves one|plan loop|learn plans by theme|match the plan to the clock|play the plan, and correct|plan long when|find the plan in|repeat the plan|build the plan",
  r"\bplan\b", ["plan"])
L("plan-no-plan", "When you do not know what to play: improve the worst piece", r"do not know what to play|which piece can i improve|wait with a useful", None, [])
L("plan-small-edges", "Accumulating small advantages: the accumulator and the grind",
  r"accumulator|small edge|grinding|won by inches|squeeze|patience", None, [])
L("plan-translate", "Translating one advantage into another", r"translating advantages|middle game to reach a good endgame|count the other assets", None, [])
L("plan-weak-squares-attack", "Fix, restrain, remove the protectors, collect",
  r"fix the target first|aim every piece at one|fight for the square that holds|pressure on a central square|press the pawn centre|look through it|square that holds his position", None, [])
L("plan-botvinnik", "Model plans: the Botvinnik system", r"botvinnik system|reverse maroczy|bind the d-pawn|transfer the bind|lock the e-pawn|freeze the d-pawn|build the bind|early d4|queen on b3 in the bind|challenge the bind", None, [])
L("plan-rubinstein-kramnik", "Model plans from Rubinstein and Kramnik: count, don't feel",
  r"king race in a pawn ending|two pawns against one|king whose f pawn|capture he cannot exploit|where the kings stand", None, [])

# ---------------------------------------------------------------- PART 12
part("12")
L("endgame-what", "What makes a position an endgame, and why endgame knowledge lasts",
  r"what makes a position an endgame|theory is the alphabet|methods outlast|endgame knowledge does not expire|time, increment and stamina", None, ["endgame"])
L("king-active", "The king is a piece: activate it in the endgame",
  r"king goes to the centre|king is a piece|activate the king|queen and the king in the endgame|king e5, the ready|10-point|ten.point", r"active king|activate the king", [])
L("transitions", "Transitions: choose the ending you want", r"transitions?|trade only into|endgame you want|know the result first", None, ["transition"])
L("square-rule", "The rule of the square", r"rule of the square|square as a calculation|can he catch the runner", r"rule of the square", ["rule of the square"])
L("key-squares", "Key squares", r"key squares", r"key square", ["key square"])
L("triangulation", "Triangulation and corresponding squares", r"triangulation|corresponding squares", r"triangulat", ["triangulation"])
L("shouldering", "Shouldering and outflanking", r"shoulder|outflank|the king must choose|king c5, the only|king g8, not", r"shoulder", ["shouldering"])
L("pawn-endings", "Pawn endings: breakthroughs, frozen pawns, two wings and the king race",
  r"breakthrough|freezing the pawns|passed pawns on two wings|rook trade that loses a pawn|king and pawn ending|pawn ending", r"pawn ending", [])
L("queen-v-pawn", "Queen against pawn", r"queen against|corner stalemate", None, [])
L("knight-v-pawn", "Knight against pawn", r"knight holds the rook pawn|king takes the knight", None, [])
L("lucena", "The Lucena position: building the bridge", r"lucena|bridge|rook behind the pawn, then check|king e8 and the check", r"lucena", ["Lucena"])
L("philidor", "The Philidor position: the third-rank defence", r"philidor (position|:)|third-rank defence|check that loses|frontal defence", r"philidor", ["Philidor"])
L("vancura", "Vancura and the short side", r"vancura|short side", None, ["Vancura"])
L("rook-endings", "Rook endings: activity, rook behind the passer, the last trade",
  r"rook in the endgame|rook behind|behind a passed pawn|rook belongs on the seventh|passed pawn can tie a rook|rook and bishop against rook and knight", r"rook ending", ["rook ending"])
L("saavedra", "The Saavedra position", r"saavedra", None, [])
L("wrong-bishop", "Bishop and pawn endings: the wrong bishop and the corner",
  r"wrong bishop|bishop alone draws|cannot reach the corner|right bishop|unwinnable bishop|same-colour bishop|theoretical draw with the king", None, ["wrong bishop"])
L("rook-v-minor", "Rook against knight, rook against bishop", r"rook against (knight|bishop)", None, [])
L("fortress", "The fortress: the draw you build", r"fortress", r"fortress", [])
L("eg-queen-trade", "Model endings I: the queen trade decision and queen endings", None, None, [])
L("eg-rook-model", "Model endings II: rook endings in practice", None, None, [])
L("eg-minor-model", "Model endings III: knight and bishop endings in practice", None, None, [])
L("eg-ocb", "Model endings IV: opposite-coloured bishop endings", r"grind in an opposite-bishop", None, [])
L("eg-majority-model", "Model endings V: majorities, passed pawns and breaks in the ending", r"queenside majority decides", None, [])

# ---------------------------------------------------------------- PART 13
part("13")
L("three-rooms", "The three rooms method: a whole-game frame from 100 to 2200",
  r"three rooms method|how to use the tracker|strict list by room|patterns and cues|rules a\. the frame", None, ["room"])
L("thinking-system", "The thinking system: one order for every move",
  r"thinking process|system from the lessons|write your own system|how to think|three questions|when you see|abstract|calculate like|safety check", None, ["thinking system"])
L("principle-collide", "When two principles collide: which one wins", r"principles collide|when to break the rule|mistakes, and when", None, [])
L("clock", "The clock: practical decisions and time trouble",
  r"clock|practical|time trouble|inaccurate but dangerous|psychology|last ten minutes", r"\bclock\b|time trouble", [])
L("style-hats", "Style: why a fixed style is a liability, and the hats",
  r"fixed style|the hat\b|metaphors install|carlsen|fighter hat|problem setter|universal style|easier side to play|\bhat\b", None, ["hat"])
L("opponent-prep", "Know the opponent; prepare body, nerves and chess",
  r"know the opponent|prepare the body|play the opponent", None, [])
L("training", "Training: active, deep, one topic; analysing your games",
  r"train active|annotated games|analy[sz]e ten|long-term training|attack, or defend, in five|five game positions|one section a day", None, [])
