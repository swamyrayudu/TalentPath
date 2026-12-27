import type { FunctionSpec } from '@/lib/tcs-nqt/types';
import type { InfyQuestion } from './types';

/**
 * Starter code in the style of the official sample paper: the student completes
 * `get_ans`, and a driver below it reads the input and prints the answer.
 *
 * Each question lists its input, one entry for each line of `input`:
 *
 *   N               one whole number
 *   R C S           whole numbers together on one line
 *   S:str           one line of text
 *   a[N]            N lines, one whole number each
 *   words[N]:str    N lines of text
 *   grid[R][C]      R lines of C whole numbers
 *   p[N]:(X, Y)     N lines, the named whole numbers on each
 *   a+b[N]          N lines, a word and a whole number on each
 *
 * `long` in front marks values that do not fit into 32 bits.
 */
const INPUTS: Record<string, string[]> = {
  // Easy
  'the-silver-stall': ['N', 'sales[N]'],
  'the-tilted-rope': ['N', 'pull[N]'],
  'lonely-labels': ['N', 'labels[N]'],
  'sweets-that-do-not-shake': ['N', 'orders[N]'],
  'the-quiet-house': ['entries:str'],
  'one-bale-in-the-shed': ['N', 'days[N]:(PRICE, GATE FEE)'],
  'the-gap-in-the-metal-line': ['T', 'M', 'kinds[M]:(THICKNESS, COUNT)'],
  'two-threads-for-one-seam': ['R C K', 'cotton[R][C]', 'silk[R][C]'],
  'the-flag-rope-of-the-fair': ['K', 'rope:str'],
  'one-page-torn-out': ['N', 'results[N]'],
  'umpires-for-three-grounds': ['A B C', 'fares[A + B + C]:(NORTH, LAKE, FORT)'],
  'the-same-word-on-both-boards': ['K', 'left:str', 'right:str'],
  'coconuts-in-threes': ['N', 'nuts[N]'],
  'the-board-with-two-keys': ['T', 'H', 'M', 'dark[M]'],
  'the-fence-with-two-rules': ['N M D E', 'posts[N]'],
  'cuts-in-the-bead-string': ['K', 'beads:str'],
  'the-tank-above-the-hostel': ['N', 'L', 'E', 'K', 'chart:str'],
  'the-ice-cart': ['N', 'D', 'F', 'corners[N]'],
  'numbers-on-the-playground': ['N', 'squares[N]'],
  'the-ladder-of-the-climbing-club': ['N', 'K', 'M', 'damaged[M]'],
  'plots-of-the-weekly-market': ['N', 'M', 'traders[N]:(A, V)', 'plots[M]'],
  'two-halls-of-the-tool-fair': ['N', 'long B', 'long C', 'K', 'tools[N]:(H, P)'],
  'the-ring-of-flower-beds': ['N', 'K', 'beds[N]'],
  'one-order-for-the-cousin': ['N', 'long orders[N]:(T, D)'],
  'the-iron-ring-of-the-wheel': ['N', 'T', 'places[N]:(A, S, P)'],
  'smooth-metres-of-the-track': ['N', 'M', 'D', 'heights[N]'],
  'the-snack-on-the-board': ['N', 'W', 'codes[N]'],
  'bundles-for-three-machines': ['A B C', 'row:str'],
  'one-club-stays-home': ['M K', 'times[M][K]'],
  'the-growing-word-wall': ['N', 'words[N]:str'],
  'happy-tokens-of-the-fair': ['N', 'K', 'G', 'tokens[N]'],
  'stalls-around-the-pond': ['N', 'M', 'stalls[N]'],
  'the-onion-board': ['N', 'K', 'D', 'board[N]'],
  'the-train-that-was-cut': ['N', 'L R', 'weights[N]'],
  'readings-of-the-fair-board': ['board:str', 'T:str'],
  'cloth-letters-in-pairs': ['N', 'words[N]:str'],
  'rings-on-the-drill-ground': ['N', 'G', 'turns[G]', 'shirts[N][N]'],
  'paint-on-the-round-tank': ['R C Q', 'jobs[Q]:(A, B, P, E, V)'],
  'side-by-side-at-the-depot': ['N', 'seats[N]'],
  'golden-tickets-on-the-rolls': ['N', 'K', 'long rolls[N]:(L, R)'],
  'rolls-in-the-tailors-cupboard': ['N', 'C', 'orders[N]'],
  'the-train-in-the-turning-yard': ['N', 'K', 'H', 'wagons[N]:(LOAD, PLATE)'],
  'metal-letters-of-the-old-press': ['word:str', 'stock[26]'],
  'fresh-letters-from-the-head-office': ['N', 'offices[N]:(DOUBT, CHIEF)'],
  'the-forest-pass': ['N', 'M', 'K', 'roads[M]:(A, B, MINUTES, TYPE)', 'depots[K]:(TOWN, DELAY)'],
  'a-coupon-from-the-bus-club': ['N', 'M', 'Q', 'lines[M]:(A, B, PRICE)'],
  'two-gears-in-the-mud': ['R', 'C', 'S', 'low[R][C]', 'high[R][C]'],
  'chargers-on-the-highland-road': ['N', 'M', 'K', 'R', 'B', 'roads[M]:(U, V, LENGTH)', 'chargers[K]'],
  'the-robot-in-the-old-mill': ['R', 'C', 'K', 'mill[R]:str'],
  'the-brother-at-the-machine': ['N', 'orders[N]:(TIME, RATE)'],

  // Medium
  'one-roll-a-day': ['N', 'C', 'prices[N]'],
  'stamps-on-the-heavy-parcel': ['K', 'T', 'kinds[K]:(VALUE, STOCK)'],
  'the-rail-of-the-reading-rooms': ['N', 'D', 'codes[N]'],
  'one-rate-for-the-ship': ['N', 'K', 'workers[N]:(POINTS, FLOOR, CARD)'],
  'flour-from-many-mills': ['N', 'long B', 'mills[N]:(P, D, S)'],
  'panels-around-the-lake': ['N', 'powers[N]'],
  'the-machine-in-the-tea-garden': ['N', 'C', 'fields[N]'],
  'lamps-at-the-edge-of-the-stage': ['N', 'K', 'T', 'lamps[N]'],
  'banners-of-the-mirror-scene': ['K', 'L', 'strip:str'],
  'the-chart-of-the-metro-drivers': ['X', 'Y', 'sheet:str'],
  'dancers-from-scene-to-scene': ['M', 'Q', 'evenings[Q]:(N, K)'],
  'deep-stations-of-the-metro': ['N', 'depths[N]'],
  'the-camera-cart-on-the-hill': ['R C', 'heights[R][C]'],
  'tiles-over-the-library-door': ['N', 'L', 'words[N]:str', 'worths[N]'],
  'cleaning-the-great-solar-field': ['R', 'C', 'Q', 'places[Q]:(ROW, PANEL)'],
  'lumps-of-dough-in-a-row': ['N', 'T', 'weights[N]'],
  'gardens-around-the-round-hill': ['N', 'K', 'crops[N]'],
  'the-cold-box-of-the-ward': ['W', 'M', 'Q', 'kinds[M]:(WEIGHT, LIFE)', 'calls[Q]:(MINUTE, KIND)'],
  'the-rusty-number-wheels': ['N', 'K', 'digits:str', 'free:str'],
  'jackets-for-the-harbour-trip': ['N', 'M', 'passengers[N]:(LOW, HIGH)', 'boxes[M]:(SIZE, COUNT)'],
  'brass-dials-at-the-harbour': ['N', 'F', 'S:str', 'T:str'],
  'slices-of-the-tea-belt': ['N', 'K', 'X', 'gardens[N]'],
  'the-tired-actors': ['N', 'K', 'D', 'codes[N]'],
  'costumes-for-the-spring-dance': ['N', 'P', 'Q', 'present:str', 'wished:str'],
  'the-letter-machine': ['M', 'long B', 'stacks[M]'],
  'the-search-desk': ['N', 'Q', 'titles[N]:str', 'beginnings[Q]:str', 'lengths[Q]:(LOW, HIGH)'],
  'tickets-of-the-long-metro': ['N', 'A', 'B', 'stamps[N]'],
  'masts-in-the-round-field': ['N', 'heights[N]'],
  'numbers-on-the-dance-shirts': ['N', 'shirts[N]'],
  'two-notebooks-of-the-night-nurse': ['N', 'M', 'K', 'first[N]', 'second[M]'],
  'the-loop-of-film': ['N', 'D', 'brightness[N]'],
  'cakes-for-two-ovens': ['N', 'K', 'orders[N]:(WOOD, POWER)'],
  'tar-on-the-port-yard': ['R', 'C', 'M', 'LOW', 'HIGH', 'drives[M]:(R1, C1, R2, C2)'],
  'vans-that-keep-the-clock': ['N', 'M', 'START', 'ENTRY', 'LAST', 'lines[M]:(U, V, EVERY, DRIVE)'],
  'arrows-in-the-hospital-lanes': ['N', 'M', 'lanes[M]:(U, V, KIND)'],
  'the-robot-at-the-solar-plant': ['R', 'C', 'grid[R]:str'],
  'groups-of-the-dance-school': ['N', 'K', 'M', 'FEE', 'levels[N]'],
  'pumps-in-the-tea-garden': ['N', 'points[N]:(SOURCE, LIMIT)'],
  'flags-along-the-quay': ['N', 'K', 'W', 'posts[N]:(PLACE, COLOUR)'],
  'colours-of-the-metro': ['N', 'colours[N]', 'tunnels[N - 1]:(A, B, LENGTH)'],
  'cables-between-the-libraries': ['N', 'M', 'K', 'S', 'cables[M]:(A, B)', 'broken[K]'],
  'the-gear-room-at-hosur': ['N', 'P', 'teeth[N]', 'Q', 'changes[Q]:(H, T)'],
  'unrest-at-the-depot': ['N', 'late[N]'],
  'lamps-of-the-long-corridor': ['K', 'lamps:str'],
  'the-counting-panel': ['N', 'limits[N]'],
  'the-half-stamp': ['FARE', 'N', 'worth[N]'],
  'the-express-with-slips': ['N', 'M', 'A[N]'],
  'number-plates-in-the-mirror': ['T', 'long numbers[T]'],
  'one-cut-in-the-parade-row': ['N', 'K', 'row[N]'],
  'wash-iron-and-one-free-coupon': ['N', 'orders[N]:(WASH, IRON)'],

  // Hard
  'filters-for-the-new-telescope': ['B', 'M', 'F', 'fees[F]', 'N', 'filters[N]:(MAKER, PRICE, SCORE)'],
  'one-free-tank-on-the-hill-line': ['D', 'C', 'S', 'G', 'N', 'sheds[N]:(P, PRICE)'],
  'horn-signals-of-the-quarry': ['N', 'PA PB PC', 'long K'],
  'balance-of-the-great-dome': ['N', 'blocks[N]:(LOAD, TWIN)'],
  'layers-of-the-old-stone-wall': ['N', 'layers[N]'],
  'every-halt-exactly-once': ['N', 'long halts[N]:(PLACE, UP, DOWN)'],
  'pressed-blocks-of-the-quarry': ['N', 'K', 'grades[N]'],
  'the-torn-book-of-the-star-watchers': ['N', 'long G', 'long L', 'F', 'long pages[F]:(PAGE, NUMBER)'],
  'two-trains-from-the-hill-junction': ['N', 'K', 'prices[2 * N]:(LAKE, RIDGE)'],
  'rolls-from-light-to-dark': ['N', 'long F', 'shades[N]'],
  'the-black-and-white-scarf': ['R', 'C', 'H', 'K', 'rows[R]:str'],
  'acts-with-more-faces': ['S:str'],
  'the-bill-in-full-notes': ['R', 'C', 'S', 'M', 'low[R][C]', 'high[R][C]'],
  'one-new-letter-in-the-border': ['S:str'],
  'silk-around-the-drum': ['N', 'rolls:str'],
  'the-desk-of-busy-spices': ['N', 'W', 'K', 'codes[N]'],
  'coins-over-the-counter': ['T', 'K', 'coins[K]:(WORTH, STOCK)'],
  'one-queue-from-two-doors': ['N', 'M', 'north[N]', 'south[M]'],
  'names-on-one-ribbon': ['N', 'names[N]:str'],
  'friends-beside-the-pillar': ['N', 'K', 'P', 'H', 'seats[N]'],
  'the-second-cup-of-the-season': ['N', 'M', 'points[N]'],
  'old-coins-at-the-museum': ['N', 'K', 'R', 'G', 'prices[N]'],
  'tools-of-the-big-hangar': ['N', 'C', 'jobs[N]:(T, M)'],
  'the-number-on-the-locker': ['M', 'D', 'locker:str'],
  'carts-behind-the-small-tractor': ['N', 'long T', 'X', 'Y', 'loads[N]'],
  'the-dancer-on-the-poles': ['N', 'D', 'heights[N]'],
  'buses-for-the-fan-clubs': ['N B', 'clubs[N]', 'buses[B]'],
  'the-museum-with-closed-halls': ['N', 'M', 'codes[N]', 'doors[N - 1]:(A, B)'],
  'songs-heard-twice': ['N', 'W', 'songs[N]'],
  'timber-for-the-shipyard': ['N', 'K', 'villages[N]:(W, NEXT, D, P)'],
  'the-number-that-shrinks': ['Q', 'K', 'D', 'long ranges[Q]:(L, R)'],
  'boats-past-dark-lighthouses': ['N M Q', 'days[N]', 'lanes[M]:(U, V, H)', 'trips[Q]:(A, B, T)'],
  'oil-for-the-last-lighthouse': ['N M', 'roads[M]:(U, V, L)'],
  'night-walk-under-the-cranes': ['R C', 'P W', 'yard[R]:str'],
  'valves-of-the-dry-dock': ['N', 'K', 'A B', 'tape[N]'],
  'the-voice-turned-upside-down': ['N Q', 'frequencies[N]', 'feeders[N - 1]', 'tests[Q]:(S, LOW, HIGH)'],
  'the-call-sign-in-the-noise': ['S:str', 'T:str', 'P:str'],
  'the-calm-tray': ['N', 'M', 'tones[N]'],
  'the-golden-coupon-run': ['D', 'S', 'N', 'sheds[N]:(P, C)'],
  'the-heat-of-the-pulses': ['Q', 'long lengths[Q]'],
  'crossing-the-hall': ['N', 'K', 'stages[N]:(A_i, B_i)'],
  'the-faded-logbook': ['N', 'M', 'G', 'L', 'readings[N]'],
  'cutting-the-paper-chain': ['chain:str'],
  'the-double-name-boards': ['N', 'words[N]:str'],
  'cable-and-radio': ['N', 'M', 'L', 'links[M]:(A, B, R, T)'],
  'the-vaccine-van': ['N', 'M', 'B', 'roads[M]:(U, V, TIME, TOLL)'],
  'two-lighthouse-tapes': ['north:str', 'south:str', 'K'],
  'painters-in-fixed-order': ['N', 'S', 'M', 'P', 'wishes[N]', 'painters[S]:(C, F)'],
  'sensors-along-the-runway': ['N', 'K', 'G', 'D', 'strengths[N]'],
  'two-hotels-for-the-crew': ['N', 'M', 'H', 'prices[N]:(MARIGOLD, LOTUS)', 'ties[M]:(A, B)'],

  // Complex
  'lanterns-of-suryagarh': ['N', 'burning[N]', 'walls[N - 1]:(U, V)'],
  'one-kitchen-for-the-town': ['N', 'residents[N]', 'roads[N - 1]:(U, V, L)'],
  'twins-on-the-ring': ['N', 'F', 'cost[N][N]'],
  'trusted-file-numbers': ['long L', 'long R', 'K'],
  'the-auditors-notebook': ['N', 'results[N]', 'Q', 'corrections[Q]:(P, V)'],
  'long-duty-in-the-tunnels': ['N', 'M', 'long K', 'A B', 'soft[N]', 'tunnels[M]:(U, V)'],
  'the-tax-walk': ['N', 'M', 'coins[N]', 'roads[M]:(U, V)'],
  'goods-over-old-bridges': ['N', 'M', 'E', 'tracks[M]:(U, V, W)', 'Q', 'orders[Q]:(A, B)'],
  'quiet-corridors': ['N', 'M', 'G', 'corridors[M]:(U, V, L)', 'Q', 'requests[Q]:(A, B, S)'],
  'binding-the-letters': ['N', 'K', 'F', 'pages[N]'],
  'two-surveyors': ['R', 'C', 'fields[R][C]'],
  'the-last-hatch': ['R', 'C', 'T', 'area[R]:str'],
  'seats-for-the-group': ['N', 'C', 'Q', 'requests[Q]:(A, B, G)'],
  'the-photo-wall': ['N', 'years[N]'],
  'forts-of-the-young-queen': ['N', 'K', 'income[N]', 'roads[N - 1]:(P, W)'],
  'the-stone-yard': ['R', 'C', 'yard[R]:str'],
  'morning-in-the-goods-yard': ['N', 'C', 'weights[N]'],
  'posts-at-the-palace': ['N', 'M', 'L', 'able[L]:(X, Y)'],
  'codes-for-the-vault': ['N', 'A', 'P:str'],
  'signals-far-apart': ['N', 'D', 'signals[N]'],
  'the-game-of-gold-bars': ['N', 'chests[N]:(B, H)'],
  'the-letter-that-never-stops': ['N', 'signs[N]', 'Q', 'long questions[Q]:(P, D)'],
  'coins-in-equal-packets': ['N', 'G', 'coins[N]'],
  'boxes-inside-boxes': ['N', 'stamps[N]', 'homes[N - 1]', 'Q', 'asked[Q]'],
  'days-of-the-tunnel-machine': ['N', 'K', 'F', 'gain[N]'],

  // Complex, questions 26 to 50
  'the-ledger-of-the-deep-mine': ['N', 'mothers[N - 1]', 'Q', 'slips[Q]:(KIND, X, V)'],
  'fees-of-the-coral-islands': ['N', 'fees[N]', 'bridges[N - 1]:(U, V)', 'Q', 'diary[Q]:(KIND, X, Y)'],
  'a-rope-for-the-lit-caves': ['N Q', 'lit[N]', 'tunnels[N - 1]:(U, V, L)', 'lines[Q]'],
  'the-map-cut-in-two': ['N M', 'roads[M]:(U, V, L)'],
  'backdrops-of-the-night-play': ['N', 'K', 'backdrops[N]'],
  'painted-stones-in-the-river': ['N Q', 'stones[N]', 'book[Q]:(P, F)'],
  'three-friends-in-the-forest': ['N', 'paths[N - 1]:(U, V, W)', 'Q', 'days[Q]:(A, B, C)'],
  'short-trees-on-the-ridge': ['N', 'heights[N]', 'Q', 'days[Q]:(L, R, X)'],
  'the-tape-of-the-silent-star': ['tape:str', 'K', 'M'],
  'the-ministers-cable-plan': ['N', 'M', 'offers[M]:(U, V, W)'],
  'the-medicine-boat': ['N', 'islands[N]:(T_i, C_i)', 'minutes[N + 1][N + 1]'],
  'toolkits-of-the-turbine-hall': ['N', 'codes[N]'],
  'the-day-one-station-sleeps': ['N', 'M', 'lines[M]:(U, V)'],
  'the-captains-second-wish': ['N', 'M', 'rest[N]', 'lanes[M]:(A, B, T)'],
  'the-belt-inspector': ['N', 'M', 'belts[M]:(A, B)'],
  'darkness-in-the-forest': ['W H', 'N', 'cameras[N]:(X, Y, P, Q)'],
  'the-panel-in-the-mine': ['N', 'S', 'tunnels[N - 1]:(U, V, C)'],
  'old-and-new-stations': ['N', 'stations[N]:(C, T)', 'cables[N - 1]:(U, V)'],
  'lamp-or-fan': ['N', 'M', 'slips[M]:(A, X, B, Y)'],
  'diesel-for-the-tanks': ['N', 'R', 'M', 'tanks[N]:(F, C)'],
  'boats-in-the-narrow-gate': ['N', 'K', 'P Q'],
  'plans-of-the-stone-company': ['N', 'M', 'prices[M]', 'values[N]', 'needs[N][M]'],
  'the-old-telescope': ['N', 'D', 'stars[N]:(B, G)'],
  'posters-on-the-theatre-wall': ['N', 'posters[N]:(L, R)'],
  'huts-with-a-well': ['N', 'K', 'wet[N]', 'paths[N - 1]:(U, V, W)'],
};

/** Questions whose answer is not one whole number: text, or a list with this many numbers. */
const RETURNS: Partial<Record<string, 'text' | '2' | 'K'>> = {
  'painted-stones-in-the-river': '2',
  'horn-signals-of-the-quarry': 'text',
  'pressed-blocks-of-the-quarry': '2',
  'oil-for-the-last-lighthouse': 'text',
  'lonely-labels': '2',
  'the-quiet-house': 'text',
  'stalls-around-the-pond': '2',
  'rings-on-the-drill-ground': '2',
  'paint-on-the-round-tank': '2',
  'the-robot-in-the-old-mill': 'text',
  'flour-from-many-mills': '2',
  'the-camera-cart-on-the-hill': '2',
  'the-cold-box-of-the-ward': '2',
  'the-rusty-number-wheels': 'text',
  'numbers-on-the-dance-shirts': '2',
  'two-notebooks-of-the-night-nurse': '2',
  'tar-on-the-port-yard': '2',
  'arrows-in-the-hospital-lanes': 'text',
  'the-robot-at-the-solar-plant': 'text',
  'colours-of-the-metro': '2',
  'lanterns-of-suryagarh': '2',
  'one-kitchen-for-the-town': '2',
  'the-vaccine-van': 'text',
  'the-ministers-cable-plan': '2',
  'the-medicine-boat': '2',
  'the-day-one-station-sleeps': '2',
  'the-captains-second-wish': '2',
  'the-belt-inspector': 'text',
  'plans-of-the-stone-company': '2',
};

/** Descriptions of values that the input text names without explaining. */
const ABOUT: Record<string, Record<string, string>> = {
  'a-rope-for-the-lit-caves': { N: 'The number of caves.', Q: 'The number of lines in the list.' },
  'the-map-cut-in-two': { N: 'The number of towns.', M: 'The number of roads.' },
  'painted-stones-in-the-river': { N: 'The number of stones.', Q: 'The number of lines in the book.' },
  'horn-signals-of-the-quarry': { PA: 'The units for the tone A.', PB: 'The units for the tone B.', PC: 'The units for the tone C.' },
  'buses-for-the-fan-clubs': { N: 'The number of clubs.', B: 'The number of buses.' },
  'boats-past-dark-lighthouses': { N: 'The number of lighthouses.', M: 'The number of lanes.', Q: 'The number of trips.' },
  'oil-for-the-last-lighthouse': { N: 'The number of places.', M: 'The number of roads.' },
  'night-walk-under-the-cranes': { R: 'The number of rows.', C: 'The number of columns.', P: 'The length of a round of the cranes.', W: 'The largest number of RESTS.' },
  'valves-of-the-dry-dock': { A: 'The smallest length of a GOOD PIECE.', B: 'The largest length of a GOOD PIECE.' },
  'the-voice-turned-upside-down': { N: 'The number of stations.', Q: 'The number of tests.' },
  'the-camera-cart-on-the-hill': { R: 'The number of rows.', C: 'The number of blocks in each row.' },
  'tickets-of-the-long-metro': { A: 'The number A of the ticket rules.', B: 'The number B of the ticket rules.' },
  'two-threads-for-one-seam': { R: 'The number of rows.', C: 'The number of columns.', K: 'The largest number of SWITCHES in the whole work.' },
  'umpires-for-three-grounds': { A: 'The umpires for the NORTH ground.', B: 'The umpires for the LAKE ground.', C: 'The umpires for the FORT ground.' },
  'the-fence-with-two-rules': { N: 'The number of posts.', M: 'The largest height of a post, in feet.', D: 'The smallest difference of heights under the first rule, in feet.', E: 'The largest difference of heights under the second rule, in feet.' },
  'bundles-for-three-machines': { A: 'The price for red with white.', B: 'The price for red with yellow.', C: 'The price for white with yellow.' },
  'one-club-stays-home': { M: 'The number of clubs.', K: 'The number of runners in each club.' },
  'the-train-that-was-cut': { L: 'The smallest sum of a USEFUL test.', R: 'The largest sum of a USEFUL test.' },
  'paint-on-the-round-tank': { R: 'The number of rows.', C: 'The number of columns.', Q: 'The number of jobs.' },
  'trusted-file-numbers': { K: 'The number that must divide the WEIGHT.' },
  'long-duty-in-the-tunnels': { A: 'The first cabin.', B: 'The last cabin.' },
  'signals-far-apart': { D: 'The smallest distance between the places of two CLEAN SIGNALS.' },
  'coins-in-equal-packets': { G: 'The PACKET SIZE of the machine.' },
  'darkness-in-the-forest': { W: 'The size of the forest from west to east, in metres.', H: 'The size of the forest from south to north, in metres.' },
};

type Part = { long: boolean } & (
  | { kind: 'numbers'; names: string[] }
  | { kind: 'text'; name: string }
  | { kind: 'list' | 'texts'; name: string; count: string }
  | { kind: 'table'; name: string; count: string; width: string; columns?: string }
  | { kind: 'pairs'; name: string; second: string; count: string }
);

function parse(entry: string): Part {
  const long = entry.startsWith('long ');
  const spec = long ? entry.slice(5) : entry;

  const pairs = spec.match(/^(\w+)\+(\w+)\[(.+)\]$/);
  if (pairs) return { kind: 'pairs', name: pairs[1], second: pairs[2], count: pairs[3], long };

  const list = spec.match(/^(\w+)\[(.+?)\](?:\[(.+)\]|:\((.+)\)|(:str))?$/);
  if (list) {
    const [, name, count, width, columns, text] = list;
    if (width) return { kind: 'table', name, count, width, long };
    if (columns) return { kind: 'table', name, count, width: String(columns.split(', ').length), columns, long };
    return { kind: text ? 'texts' : 'list', name, count, long };
  }

  if (spec.endsWith(':str')) return { kind: 'text', name: spec.slice(0, -4), long };
  return { kind: 'numbers', names: spec.split(' '), long };
}

const namesOf = (part: Part) =>
  part.kind === 'numbers' ? part.names : part.kind === 'pairs' ? [part.name, part.second] : [part.name];

/** Text for the body of `get_ans`, above the place for the code. */
const columnNotes = (parts: Part[], mark: string) =>
  parts.flatMap((p) => (p.kind === 'table' && p.columns ? [`${mark} ${p.name}: each row is [${p.columns}]`] : []));

type Answer = 'number' | 'text' | '2' | 'K';

/** Put lines at one level of indentation. */
const indent = (lines: string[], by = '    ') => lines.map((line) => (line ? by + line : line)).join('\n');

function python(parts: Part[], answer: Answer): string {
  const args = parts.flatMap(namesOf).join(', ');
  const read = parts.flatMap((p) => {
    switch (p.kind) {
      case 'numbers':
        return p.names.length === 1
          ? [`${p.names[0]} = int(input())`]
          : [`${p.names.join(', ')} = map(int, input().split())`];
      case 'text':
        return [`${p.name} = input().strip()`];
      case 'list':
        return [`${p.name} = [int(input()) for _ in range(${p.count})]`];
      case 'texts':
        return [`${p.name} = [input().strip() for _ in range(${p.count})]`];
      case 'table':
        return [`${p.name} = [list(map(int, input().split())) for _ in range(${p.count})]`];
      case 'pairs':
        return [
          `${p.name}, ${p.second} = [], []`,
          `for _ in range(${p.count}):`,
          '    word, number = input().split()',
          `    ${p.name}.append(word)`,
          `    ${p.second}.append(int(number))`,
        ];
    }
  });
  const empty = { number: '0', text: '""', '2': '[0, 0]', K: '[0] * K' }[answer];
  const list = answer === '2' || answer === 'K';

  return `def get_ans(${args}):
${indent([...columnNotes(parts, '#'), '# Write your code here', `return ${empty}`])}


def main():
${indent([...read, `print(${list ? '*' : ''}get_ans(${args}))`])}


if __name__ == "__main__":
    main()
`;
}

function java(parts: Part[], answer: Answer): string {
  const type = (p: Part) => (p.long ? 'long' : 'int');
  const next = (p: Part) => (p.long ? 'Long.parseLong(next())' : 'Integer.parseInt(next())');
  const params = parts.flatMap((p) => {
    switch (p.kind) {
      case 'numbers':
        return p.names.map((name) => `${type(p)} ${name}`);
      case 'text':
        return [`String ${p.name}`];
      case 'list':
        return [`${type(p)}[] ${p.name}`];
      case 'texts':
        return [`String[] ${p.name}`];
      case 'table':
        return [`${type(p)}[][] ${p.name}`];
      case 'pairs':
        return [`String[] ${p.name}`, `int[] ${p.second}`];
    }
  });
  const read = parts.flatMap((p) => {
    const loop = 'count' in p ? `for (int i = 0; i < ${p.count}; i++)` : '';
    switch (p.kind) {
      case 'numbers':
        return p.names.map((name) => `${type(p)} ${name} = ${next(p)};`);
      case 'text':
        return [`String ${p.name} = next();`];
      case 'list':
        return [`${type(p)}[] ${p.name} = new ${type(p)}[${p.count}];`, `${loop} ${p.name}[i] = ${next(p)};`];
      case 'texts':
        return [`String[] ${p.name} = new String[${p.count}];`, `${loop} ${p.name}[i] = next();`];
      case 'table':
        return [
          `${type(p)}[][] ${p.name} = new ${type(p)}[${p.count}][${p.width}];`,
          loop,
          `    for (int j = 0; j < ${p.width}; j++) ${p.name}[i][j] = ${next(p)};`,
        ];
      case 'pairs':
        return [
          `String[] ${p.name} = new String[${p.count}];`,
          `int[] ${p.second} = new int[${p.count}];`,
          `${loop} {`,
          `    ${p.name}[i] = next();`,
          `    ${p.second}[i] = Integer.parseInt(next());`,
          '}',
        ];
    }
  });
  const call = `get_ans(${parts.flatMap(namesOf).join(', ')})`;
  const [result, empty, print] = {
    number: ['long', '0', [`System.out.println(${call});`]],
    text: ['String', '""', [`System.out.println(${call});`]],
    '2': ['long[]', 'new long[2]', listOutput()],
    K: ['long[]', 'new long[K]', listOutput()],
  }[answer] as [string, string, string[]];

  function listOutput() {
    return [
      'StringBuilder out = new StringBuilder();',
      `for (long x : ${call}) out.append(x).append(' ');`,
      'System.out.println(out.toString().trim());',
    ];
  }

  return `import java.io.*;
import java.util.*;

public class Main {
    static ${result} get_ans(${params.join(', ')}) {
${indent([...columnNotes(parts, '//'), '// Write your code here', `return ${empty};`], '        ')}
    }

    public static void main(String[] args) throws IOException {
${indent([...read, '', ...print], '        ')}
    }

    static BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer tokens = new StringTokenizer("");

    static String next() throws IOException {
        while (!tokens.hasMoreTokens()) tokens = new StringTokenizer(reader.readLine());
        return tokens.nextToken();
    }
}
`;
}

function cpp(parts: Part[], answer: Answer): string {
  const type = (p: Part) => (p.long ? 'long long' : 'int');
  const params = parts.flatMap((p) => {
    switch (p.kind) {
      case 'numbers':
        return p.names.map((name) => `${type(p)} ${name}`);
      case 'text':
        return [`string ${p.name}`];
      case 'list':
        return [`vector<${type(p)}> &${p.name}`];
      case 'texts':
        return [`vector<string> &${p.name}`];
      case 'table':
        return [`vector<vector<${type(p)}>> &${p.name}`];
      case 'pairs':
        return [`vector<string> &${p.name}`, `vector<int> &${p.second}`];
    }
  });
  const read = parts.flatMap((p) => {
    switch (p.kind) {
      case 'numbers':
        return [`${type(p)} ${p.names.join(', ')};`, `cin >> ${p.names.join(' >> ')};`];
      case 'text':
        return [`string ${p.name};`, `cin >> ${p.name};`];
      case 'list':
      case 'texts':
        return [
          `vector<${p.kind === 'texts' ? 'string' : type(p)}> ${p.name}(${p.count});`,
          `for (auto &x : ${p.name}) cin >> x;`,
        ];
      case 'table':
        return [
          `vector<vector<${type(p)}>> ${p.name}(${p.count}, vector<${type(p)}>(${p.width}));`,
          `for (auto &row : ${p.name})`,
          '    for (auto &x : row) cin >> x;',
        ];
      case 'pairs':
        return [
          `vector<string> ${p.name}(${p.count});`,
          `vector<int> ${p.second}(${p.count});`,
          `for (int i = 0; i < ${p.count}; i++) cin >> ${p.name}[i] >> ${p.second}[i];`,
        ];
    }
  });
  const call = `get_ans(${parts.flatMap(namesOf).join(', ')})`;
  const list = answer === '2' || answer === 'K';
  const result = list ? 'vector<long long>' : answer === 'text' ? 'string' : 'long long';
  const empty = list ? `vector<long long>(${answer})` : answer === 'text' ? '""' : '0';

  return `#include <bits/stdc++.h>
using namespace std;

${result} get_ans(${params.join(', ')}) {
${indent([...columnNotes(parts, '//'), '// Write your code here', `return ${empty};`])}
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

${indent([...read, '', ...(list ? [`for (long long x : ${call}) cout << x << ' ';`, "cout << '\\n';"] : [`cout << ${call} << '\\n';`]), 'return 0;'])}
}
`;
}

function c(parts: Part[], answer: Answer): string {
  const type = (p: Part) => (p.long ? 'long long' : 'int');
  const mark = (p: Part) => (p.long ? '%lld' : '%d');
  const params = parts.flatMap((p) => {
    switch (p.kind) {
      case 'numbers':
        return p.names.map((name) => `${type(p)} ${name}`);
      case 'text':
        return [`char *${p.name}`];
      case 'list':
        return [`${type(p)} ${p.name}[]`];
      case 'texts':
        return [`char *${p.name}[]`];
      case 'table':
        return [`${type(p)} ${p.name}[][${p.width}]`];
      case 'pairs':
        return [`char *${p.name}[]`, `int ${p.second}[]`];
    }
  });
  const read = parts.flatMap((p) => {
    const size = 'count' in p ? (/\W/.test(p.count) ? `(${p.count})` : p.count) : '';
    const loop = 'count' in p ? `for (int i = 0; i < ${p.count}; i++)` : '';
    switch (p.kind) {
      case 'numbers':
        return [
          `${type(p)} ${p.names.join(', ')};`,
          `scanf("${p.names.map(() => mark(p)).join(' ')}", ${p.names.map((name) => `&${name}`).join(', ')});`,
        ];
      case 'text':
        return [`char *${p.name} = read_text();`];
      case 'list':
        return [
          `${type(p)} *${p.name} = malloc(${size} * sizeof(${type(p)}));`,
          `${loop} scanf("${mark(p)}", &${p.name}[i]);`,
        ];
      case 'texts':
        return [`char **${p.name} = malloc(${size} * sizeof(char *));`, `${loop} ${p.name}[i] = read_text();`];
      case 'table':
        return [
          `${type(p)} (*${p.name})[${p.width}] = malloc(${size} * sizeof(*${p.name}));`,
          loop,
          `    for (int j = 0; j < ${p.width}; j++) scanf("${mark(p)}", &${p.name}[i][j]);`,
        ];
      case 'pairs':
        return [
          `char **${p.name} = malloc(${size} * sizeof(char *));`,
          `int *${p.second} = malloc(${size} * sizeof(int));`,
          `${loop} {`,
          `    ${p.name}[i] = read_text();`,
          `    scanf("%d", &${p.second}[i]);`,
          '}',
        ];
    }
  });
  const args = parts.flatMap(namesOf).join(', ');
  const list = answer === '2' || answer === 'K';
  const readsText = parts.some((p) => p.kind === 'text' || p.kind === 'texts' || p.kind === 'pairs');

  // C cannot return a list, so the function fills one.
  const [head, end, print] = list
    ? [
        `void get_ans(${[...params, 'long long ans[]'].join(', ')})`,
        [`// Put the answer into ${answer === '2' ? 'ans[0] and ans[1]' : 'ans[0], ans[1], ..., ans[K - 1]'}`],
        [
          `long long *ans = calloc(${answer}, sizeof(long long));`,
          `get_ans(${args}, ans);`,
          `for (int i = 0; i < ${answer}; i++) printf("%lld ", ans[i]);`,
          'printf("\\n");',
        ],
      ]
    : answer === 'text'
      ? [`char *get_ans(${params.join(', ')})`, ['return "";'], [`printf("%s\\n", get_ans(${args}));`]]
      : [`long long get_ans(${params.join(', ')})`, ['return 0;'], [`printf("%lld\\n", get_ans(${args}));`]];

  return `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

${head} {
${indent([...columnNotes(parts, '//'), '// Write your code here', ...end])}
}
${
  readsText
    ? `
char *read_text() {
    static char buffer[200005];
    scanf("%200004s", buffer);
    return strdup(buffer);
}
`
    : ''
}
int main() {
${indent([...read, '', ...print, 'return 0;'])}
}
`;
}

const partsOf = (slug: string) => INPUTS[slug].map(parse);

/** Code for each language, with `get_ans` left to the student. */
export function startersFor(slug: string): Record<string, string> {
  const parts = partsOf(slug);
  const answer = RETURNS[slug] ?? 'number';
  return { python: python(parts, answer), java: java(parts, answer), cpp: cpp(parts, answer), c: c(parts, answer) };
}

const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** "Next N lines: one integer each, the sale of a stall." becomes "The sale of a stall." */
function describe(line: string, name: string): string {
  const text = line
    .replace(/^[^:]*: /, '')
    .replace(/^(one|two|three|four|[A-Z]) (integers?|words?|characters)( each)?, (?=the |an? |\d|[A-Z])/, '')
    .replace(new RegExp(`^${name}, `), '');
  return sentence(text);
}

const TYPES = {
  numbers: 'INTEGER',
  text: 'STRING',
  list: 'INTEGER ARRAY',
  texts: 'STRING ARRAY',
  table: 'INTEGER 2D ARRAY',
} as const;

/** The "Function Description" of the official sample paper, made from the text of the question. */
export function functionSpec(question: Pick<InfyQuestion, 'slug' | 'input' | 'output'>): FunctionSpec {
  const lines = question.input.split('\n');
  const answer = RETURNS[question.slug] ?? 'number';
  return {
    name: 'get_ans',
    params: partsOf(question.slug).flatMap((p, i) =>
      namesOf(p).map((name, j) => {
        const type = p.kind === 'pairs' ? (j === 0 ? TYPES.texts : TYPES.list) : TYPES[p.kind];
        const columns = p.kind === 'table' && p.columns ? ` Each row is [${p.columns}].` : '';
        return { name, type, about: ABOUT[question.slug]?.[name] ?? describe(lines[i], name) + columns };
      }),
    ),
    returns: {
      type: answer === 'number' ? 'INTEGER' : answer === 'text' ? 'STRING' : 'INTEGER ARRAY',
      about: sentence(question.output.replace(/^(One (integer|line|character)|Two integers on one line with a space between them), /, '')),
    },
  };
}
