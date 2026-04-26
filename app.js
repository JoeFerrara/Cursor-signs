const signs = [
  {
    id: "stop",
    name: "Stop",
    category: "Regulatory",
    shape: "octagon",
    symbol: "STOP",
    color: "red",
    short: "Come to a complete stop and yield before entering.",
    driver: "Stop at the limit line, crosswalk, or before the intersection. Look left, right, then left again before moving.",
    pedestrian: "Expect vehicles to stop, but make eye contact before crossing.",
    memory: "The only common octagon on U.S. roads is a stop sign.",
    scenario: "Four-way intersection",
    correct: "The driver stops fully, checks for people and cars, then proceeds when the way is clear.",
    incorrect: "Running the stop sign can put the car directly in cross traffic.",
    risk: "Cross traffic may T-bone the car, and a nearby officer may issue a citation."
  },
  {
    id: "yield",
    name: "Yield",
    category: "Regulatory",
    shape: "triangle",
    symbol: "YIELD",
    color: "red-white",
    short: "Slow down and let other traffic or pedestrians go first.",
    driver: "Reduce speed, prepare to stop, and enter only when there is a safe gap.",
    pedestrian: "Watch for turning vehicles that should give way before you step out.",
    memory: "An upside-down triangle warns that someone else has priority.",
    scenario: "Merging onto a busy road",
    correct: "The car slows, waits for a gap, and merges smoothly behind traffic.",
    incorrect: "Forcing into the lane can surprise drivers already on the road.",
    risk: "A through vehicle may strike the side of the yielding car."
  },
  {
    id: "speed-limit",
    name: "Speed Limit",
    category: "Regulatory",
    shape: "rectangle",
    symbol: "45",
    color: "white",
    short: "Do not drive faster than the posted speed in normal conditions.",
    driver: "Check your speedometer and slow down for weather, traffic, school zones, or curves.",
    pedestrian: "Higher posted speeds mean longer stopping distances; cross with extra care.",
    memory: "Black text on a white rectangle usually tells you a law.",
    scenario: "Straight suburban road",
    correct: "The car holds the limit and has enough room to brake for a crossing person.",
    incorrect: "Speeding reduces reaction time and increases crash severity.",
    risk: "The driver may be unable to stop before the crosswalk."
  },
  {
    id: "school-zone",
    name: "School Zone",
    category: "Warning",
    shape: "pentagon",
    symbol: "SCHOOL",
    color: "fluorescent",
    short: "Children may be walking, biking, or crossing nearby.",
    driver: "Slow to the posted school-zone speed and scan sidewalks, buses, and crosswalks.",
    pedestrian: "Use marked crossings and follow crossing guard instructions.",
    memory: "Fluorescent yellow-green signs often protect people outside vehicles.",
    scenario: "School crosswalk",
    correct: "The car slows early while students cross under the guard's direction.",
    incorrect: "Ignoring the warning can put children in the car's path.",
    risk: "A crossing guard may blow a whistle as a child steps into danger."
  },
  {
    id: "pedestrian-crossing",
    name: "Pedestrian Crossing",
    category: "Warning",
    shape: "diamond",
    symbol: "PED XING",
    color: "yellow",
    short: "People may be crossing the roadway ahead.",
    driver: "Slow down, cover the brake, and stop for pedestrians in the crosswalk.",
    pedestrian: "Cross at the marked area and keep watching both directions.",
    memory: "A walking-person symbol means the road is shared with people on foot.",
    scenario: "Marked crosswalk",
    correct: "The driver stops before the crosswalk and the pedestrian crosses safely.",
    incorrect: "Failing to yield can trap a pedestrian in the lane.",
    risk: "A last-second swerve may cause a skid or a near miss."
  },
  {
    id: "railroad-crossing",
    name: "Railroad Crossing",
    category: "Warning",
    shape: "circle",
    symbol: "RR",
    color: "yellow",
    short: "Railroad tracks are ahead; trains have the right of way.",
    driver: "Slow, look and listen, obey gates and lights, and never stop on tracks.",
    pedestrian: "Cross tracks only at legal crossings and stay off rails.",
    memory: "The yellow circle is an early warning for a railroad crossing.",
    scenario: "Railroad tracks",
    correct: "The car stops behind the gate while the train passes.",
    incorrect: "Trying to beat the train is extremely dangerous.",
    risk: "A train cannot swerve and needs a long distance to stop."
  },
  {
    id: "do-not-enter",
    name: "Do Not Enter",
    category: "Regulatory",
    shape: "circle-bar",
    symbol: "DO NOT ENTER",
    color: "red",
    short: "You must not drive into this roadway or ramp.",
    driver: "Turn around safely; the lane likely carries opposing traffic.",
    pedestrian: "Be alert near ramps where confused drivers may reverse or turn around.",
    memory: "A red circle with a white bar means entry is blocked.",
    scenario: "Wrong-way ramp",
    correct: "The driver recognizes the sign and turns away from the ramp.",
    incorrect: "Entering can place the car head-on against traffic.",
    risk: "Oncoming vehicles may appear quickly with little escape space."
  },
  {
    id: "one-way",
    name: "One Way",
    category: "Regulatory",
    shape: "rectangle-wide",
    symbol: "ONE WAY",
    color: "black-white",
    short: "Traffic is permitted only in the arrow's direction.",
    driver: "Turn only with the arrow and position your vehicle for one-way lane rules.",
    pedestrian: "Look mainly from the direction traffic should come, but still check both ways.",
    memory: "The arrow is the allowed direction of travel.",
    scenario: "Downtown one-way street",
    correct: "The car turns with the arrow and joins traffic smoothly.",
    incorrect: "Driving opposite the arrow creates a wrong-way conflict.",
    risk: "A police officer may stop the driver before a head-on crash occurs."
  },
  {
    id: "no-u-turn",
    name: "No U-Turn",
    category: "Regulatory",
    shape: "rectangle",
    symbol: "NO U",
    color: "white-red",
    short: "Do not turn around at this location.",
    driver: "Continue to a legal place to turn, such as a marked turnaround or side street.",
    pedestrian: "Do not assume a driver will swing across the crosswalk illegally.",
    memory: "A curved arrow with a slash cancels that movement.",
    scenario: "Busy avenue median",
    correct: "The driver continues ahead and uses a safer legal turn later.",
    incorrect: "An illegal U-turn cuts across several lanes.",
    risk: "A following car may brake hard or strike the turning vehicle."
  },
  {
    id: "no-left-turn",
    name: "No Left Turn",
    category: "Regulatory",
    shape: "rectangle",
    symbol: "NO LEFT",
    color: "white-red",
    short: "Left turns are prohibited here.",
    driver: "Go straight or use an approved route for the turn.",
    pedestrian: "Expect fewer turning vehicles, but continue scanning intersections.",
    memory: "The slash shows the pictured turn is not allowed.",
    scenario: "Signalized intersection",
    correct: "The driver obeys the sign and continues through the intersection.",
    incorrect: "Turning left can cross the path of oncoming traffic.",
    risk: "An oncoming car may hit the turning vehicle."
  },
  {
    id: "keep-right",
    name: "Keep Right",
    category: "Regulatory",
    shape: "rectangle",
    symbol: "KEEP RIGHT",
    color: "white",
    short: "Pass to the right of an island, obstruction, or divider.",
    driver: "Move to the right side of the obstacle unless directed otherwise.",
    pedestrian: "Use marked refuge islands and watch vehicles passing on the correct side.",
    memory: "The arrow points to the safe side of the obstruction.",
    scenario: "Median island",
    correct: "The car follows the arrow around the island.",
    incorrect: "Going left of the island enters opposing traffic space.",
    risk: "A head-on conflict may happen around the divider."
  },
  {
    id: "lane-merge",
    name: "Lane Ends / Merge",
    category: "Warning",
    shape: "diamond",
    symbol: "MERGE",
    color: "yellow",
    short: "A lane is ending and vehicles must blend together.",
    driver: "Signal, adjust speed, and merge zipper-style when safe.",
    pedestrian: "Be cautious at work zones and ramp areas where drivers change lanes.",
    memory: "Converging lines show lanes becoming one.",
    scenario: "Lane closure",
    correct: "Drivers leave space and alternate merging without sudden moves.",
    incorrect: "Refusing to merge or speeding ahead can squeeze another vehicle.",
    risk: "A sideswipe can occur as two cars compete for one lane."
  },
  {
    id: "traffic-signal",
    name: "Traffic Signal Ahead",
    category: "Warning",
    shape: "diamond",
    symbol: "SIGNAL",
    color: "yellow",
    short: "A traffic light is ahead, so be prepared to stop.",
    driver: "Look ahead, avoid speeding up for yellow, and stop smoothly when needed.",
    pedestrian: "Use walk signals and watch for red-light runners.",
    memory: "The signal icon warns of changing right-of-way ahead.",
    scenario: "Approaching light",
    correct: "The driver slows and stops as the signal changes red.",
    incorrect: "Racing the light can put the car into crossing traffic.",
    risk: "Cross traffic may start moving while the red-light runner enters."
  },
  {
    id: "slippery",
    name: "Slippery When Wet",
    category: "Warning",
    shape: "diamond",
    symbol: "SKID",
    color: "yellow",
    short: "The road can become slick in rain, ice, or snow.",
    driver: "Reduce speed, increase following distance, and steer gently.",
    pedestrian: "Remember vehicles may need more distance to stop near crosswalks.",
    memory: "Wavy tire tracks mean traction can disappear.",
    scenario: "Rainy curve",
    correct: "The car slows before the wet curve and stays in lane.",
    incorrect: "Entering too fast can cause a skid.",
    risk: "The vehicle may slide across the lane into a barrier."
  },
  {
    id: "curve",
    name: "Curve Ahead",
    category: "Warning",
    shape: "diamond",
    symbol: "CURVE",
    color: "yellow",
    short: "The road bends ahead; speed and steering need adjustment.",
    driver: "Slow before the curve and keep both hands ready for steady steering.",
    pedestrian: "Avoid crossing where drivers have limited sight distance.",
    memory: "The bent arrow previews the road shape.",
    scenario: "Rural bend",
    correct: "The car slows before the bend and tracks smoothly around it.",
    incorrect: "Taking the curve too fast can cross the centerline.",
    risk: "An oncoming vehicle may appear as the car drifts wide."
  },
  {
    id: "divided-highway",
    name: "Divided Highway Begins",
    category: "Warning",
    shape: "diamond",
    symbol: "DIVIDED",
    color: "yellow",
    short: "A median or barrier will separate opposing traffic ahead.",
    driver: "Stay to the right of the divider and watch for lane changes.",
    pedestrian: "Cross only at marked locations; medians may change crossing distance.",
    memory: "A center island splits two arrows apart.",
    scenario: "Highway transition",
    correct: "The car keeps right as the median begins.",
    incorrect: "Missing the sign can send the car toward the divider.",
    risk: "A sudden swerve may cause a crash with the median or another lane."
  },
  {
    id: "road-work",
    name: "Road Work Ahead",
    category: "Work Zone",
    shape: "diamond",
    symbol: "WORK",
    color: "orange",
    short: "Workers, equipment, lane shifts, or flaggers may be ahead.",
    driver: "Slow down, obey flaggers, and leave extra space.",
    pedestrian: "Follow temporary walkways and avoid work equipment.",
    memory: "Orange signs mean temporary traffic-control conditions.",
    scenario: "Construction zone",
    correct: "The driver slows and follows the flagger through the work zone.",
    incorrect: "Ignoring the sign can endanger workers and drivers.",
    risk: "A worker or cone taper may be in the lane."
  },
  {
    id: "detour",
    name: "Detour",
    category: "Work Zone",
    shape: "rectangle-wide",
    symbol: "DETOUR",
    color: "orange",
    short: "The normal route is closed or redirected.",
    driver: "Follow the detour arrows until signs return you to the route.",
    pedestrian: "Use posted temporary paths and avoid closed sidewalks.",
    memory: "Orange route signs guide you around temporary closures.",
    scenario: "Closed street",
    correct: "The driver follows the detour and avoids the closure.",
    incorrect: "Driving into a closure can trap the car near equipment.",
    risk: "The vehicle may meet barriers, workers, or unfinished pavement."
  },
  {
    id: "bike-crossing",
    name: "Bicycle Crossing",
    category: "Warning",
    shape: "diamond",
    symbol: "BIKE",
    color: "yellow",
    short: "Bicyclists may enter or cross the roadway.",
    driver: "Slow down, check mirrors and blind spots, and give riders space.",
    pedestrian: "Watch for bikes on shared paths and crosswalk approaches.",
    memory: "The bicycle symbol marks a place where riders mix with traffic.",
    scenario: "Bike trail crossing",
    correct: "The car slows and lets a cyclist cross before turning.",
    incorrect: "Turning without looking can cut off a cyclist.",
    risk: "A cyclist may be struck in the crosswalk or bike lane."
  },
  {
    id: "deer-crossing",
    name: "Deer Crossing",
    category: "Warning",
    shape: "diamond",
    symbol: "DEER",
    color: "yellow",
    short: "Animals may enter the road unexpectedly.",
    driver: "Slow at dawn, dusk, and wooded areas; brake firmly but avoid wild swerves.",
    pedestrian: "Use extra caution on rural roads with limited lighting.",
    memory: "The animal silhouette points to wildlife movement.",
    scenario: "Wooded roadway",
    correct: "The driver slows and brakes as an animal appears.",
    incorrect: "Speeding leaves little time to react.",
    risk: "A sudden swerve can send the car off the road."
  },
  {
    id: "hospital",
    name: "Hospital",
    category: "Guide",
    shape: "square",
    symbol: "H",
    color: "blue",
    short: "Hospital services are nearby.",
    driver: "Follow directional signs calmly; emergency vehicles may be nearby.",
    pedestrian: "Expect ambulances and distracted drivers near entrances.",
    memory: "Blue signs guide travelers to services.",
    scenario: "Hospital entrance",
    correct: "The driver signals early and yields to an ambulance.",
    incorrect: "Blocking the entrance delays emergency movement.",
    risk: "An ambulance may need the driveway immediately."
  },
  {
    id: "parking",
    name: "Parking",
    category: "Guide",
    shape: "square",
    symbol: "P",
    color: "blue",
    short: "Parking is available in the indicated area.",
    driver: "Enter slowly, watch for pedestrians, and follow lot markings.",
    pedestrian: "Watch for backing vehicles in lots and garages.",
    memory: "Blue service signs help you find destinations and amenities.",
    scenario: "Parking garage",
    correct: "The driver slows and yields to a person walking through the lot.",
    incorrect: "Rushing into parking areas can surprise pedestrians.",
    risk: "A backing car or walking shopper may be hidden."
  },
  {
    id: "route-marker",
    name: "Interstate Route Marker",
    category: "Guide",
    shape: "shield",
    symbol: "I-80",
    color: "blue-red",
    short: "Identifies an Interstate highway route.",
    driver: "Use it for navigation and lane choice before ramps or splits.",
    pedestrian: "Interstates are not pedestrian routes except at separated crossings.",
    memory: "The red, white, and blue shield marks Interstate routes.",
    scenario: "Freeway ramp split",
    correct: "The driver reads the marker early and chooses the correct ramp.",
    incorrect: "A last-second lane change can cut across traffic.",
    risk: "A sideswipe or missed exit may happen near the gore area."
  },
  {
    id: "crossbuck",
    name: "Railroad Crossbuck",
    category: "Regulatory",
    shape: "crossbuck",
    symbol: "RAILROAD CROSSING",
    color: "white",
    short: "The tracks are here; yield to trains.",
    driver: "Stop when lights flash, gates lower, or a train is approaching.",
    pedestrian: "Never walk around lowered gates or linger on tracks.",
    memory: "The white X marks the actual railroad crossing.",
    scenario: "Track crossing",
    correct: "The car waits until lights stop and the path is clear.",
    incorrect: "Driving around gates risks being trapped on tracks.",
    risk: "A second train can arrive after the first has passed."
  },
  {
    id: "walk-signal",
    name: "Pedestrian Walk Signal",
    category: "Pedestrian",
    shape: "signal",
    symbol: "WALK",
    color: "black",
    short: "The walk symbol tells pedestrians when crossing is permitted.",
    driver: "Yield to people in the crosswalk and avoid blocking it.",
    pedestrian: "Start crossing on WALK and finish promptly if it changes while crossing.",
    memory: "A walking person or WALK word grants pedestrian movement.",
    scenario: "City crosswalk",
    correct: "The pedestrian starts on WALK while cars wait behind the line.",
    incorrect: "Crossing on DON'T WALK can place a person in turning traffic.",
    risk: "A turning vehicle may not expect someone to step out."
  },
  {
    id: "wrong-way",
    name: "Wrong Way",
    category: "Regulatory",
    shape: "rectangle",
    symbol: "WRONG WAY",
    color: "red",
    short: "You are traveling against permitted traffic direction.",
    driver: "Pull over safely, turn around only when safe, and leave the roadway.",
    pedestrian: "Stay away from the roadway edge if a wrong-way driver appears.",
    memory: "Red regulatory signs demand immediate correction.",
    scenario: "Freeway off-ramp",
    correct: "The driver stops before entering and backs away when safe.",
    incorrect: "Continuing creates a high-speed head-on danger.",
    risk: "Oncoming headlights may appear directly ahead."
  }
];

const categories = ["All", ...new Set(signs.map((sign) => sign.category))];
const state = {
  currentSignId: "yield",
  filter: "All",
  query: "",
  outcome: "correct",
  quizIndex: 0,
  score: 0,
  answered: false
};

const signGrid = document.querySelector("#signGrid");
const filterBar = document.querySelector("#filterBar");
const searchInput = document.querySelector("#searchInput");
const lessonPanel = document.querySelector("#lessonPanel");
const simulatorTitle = document.querySelector("#simulatorTitle");
const simulatorDescription = document.querySelector("#simulatorDescription");
const outcomeBadge = document.querySelector("#outcomeBadge");
const simScene = document.querySelector("#simScene");
const runCorrect = document.querySelector("#runCorrect");
const runIncorrect = document.querySelector("#runIncorrect");
const quizQuestion = document.querySelector("#quizQuestion");
const quizOptions = document.querySelector("#quizOptions");
const quizFeedback = document.querySelector("#quizFeedback");
const nextQuestion = document.querySelector("#nextQuestion");
const quizScore = document.querySelector("#quizScore");
const signCount = document.querySelector("#signCount");

function signClasses(sign) {
  const shapeMap = {
    octagon: "octagon",
    triangle: "triangle",
    diamond: "diamond",
    rectangle: "rectangle",
    "rectangle-wide": "rectangle",
    square: "square",
    pentagon: "pentagon",
    circle: "circle",
    "circle-bar": "circle",
    shield: "route",
    crossbuck: "rectangle",
    signal: "rectangle"
  };
  const colorMap = {
    red: "red",
    "red-white": "white",
    white: "white",
    fluorescent: "yellow",
    yellow: "yellow",
    "black-white": "white",
    "white-red": "white",
    orange: "orange",
    blue: "blue",
    "blue-red": "blue",
    black: "white"
  };

  return `sign-icon shape-${shapeMap[sign.shape] || "rectangle"} color-${colorMap[sign.color] || "white"}`;
}

function renderSignArt(sign, small = false) {
  return `
    <div class="${signClasses(sign)} ${small ? "mini" : "large"}" aria-hidden="true">
      <span class="symbol">${sign.symbol}</span>
    </div>
  `;
}

function renderFilters() {
  filterBar.innerHTML = categories
    .map(
      (category) => `
        <button class="tab ${category === state.filter ? "active" : ""}" data-filter="${category}">
          ${category}
        </button>
      `
    )
    .join("");
}

function filteredSigns() {
  const query = state.query.trim().toLowerCase();
  return signs.filter((sign) => {
    const matchesCategory = state.filter === "All" || sign.category === state.filter;
    const text = `${sign.name} ${sign.category} ${sign.short} ${sign.driver} ${sign.pedestrian}`.toLowerCase();
    return matchesCategory && (!query || text.includes(query));
  });
}

function renderSignGrid() {
  const visibleSigns = filteredSigns();
  signCount.textContent = `${signs.length} signs`;
  signGrid.innerHTML = visibleSigns
    .map(
      (sign) => `
        <button class="${sign.id === state.currentSignId ? "active" : ""}" data-sign="${sign.id}" type="button">
          ${renderSignArt(sign, true)}
          <div>
            <small>${sign.category}</small>
            <h3>${sign.name}</h3>
            <p>${sign.short}</p>
          </div>
        </button>
      `
    )
    .join("");
}

function currentSign() {
  return signs.find((sign) => sign.id === state.currentSignId) || signs[0];
}

function renderLesson() {
  const sign = currentSign();
  lessonPanel.innerHTML = `
    <div class="lesson-layout">
      <div class="sign-showcase">
        <div class="sign-wrap">
          ${renderSignArt(sign)}
          <div class="sign-post"></div>
        </div>
      </div>
      <div class="lesson-copy">
        <p class="eyebrow">${sign.category} sign</p>
        <h2>${sign.name}</h2>
        <p>${sign.short}</p>
        <div class="badge-row">
          <span class="badge">${sign.shape.replace("-", " ")}</span>
          <span class="badge blue">${sign.color.replace("-", " ")}</span>
          <span class="badge green">${sign.scenario}</span>
        </div>
        <div class="info-grid">
          <div class="info-card">
            <strong>What drivers should do</strong>
            <p>${sign.driver}</p>
          </div>
          <div class="info-card">
            <strong>What pedestrians should know</strong>
            <p>${sign.pedestrian}</p>
          </div>
          <div class="info-card">
            <strong>Memory clue</strong>
            <p>${sign.memory}</p>
          </div>
          <div class="info-card">
            <strong>If ignored</strong>
            <p>${sign.risk}</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function vehicle(className = "") {
  return `
    <div class="${className}">
      <span class="car-top"></span>
      <span class="car-body"></span>
      <span class="wheel front"></span>
      <span class="wheel back"></span>
    </div>
  `;
}

function pedestrian(className = "") {
  return `<div class="person ${className}"></div>`;
}

function officer(visible) {
  return `<div class="police ${visible ? "visible" : ""}"></div>`;
}

function renderSceneElements(sign, isCorrect, chaos) {
  const showPedestrian = ["school-zone", "pedestrian-crossing", "walk-signal", "parking"].includes(sign.id);
  const showTrain = ["railroad-crossing", "crossbuck"].includes(sign.id);
  const showWorker = ["road-work", "detour"].includes(sign.id);
  const showBike = sign.id === "bike-crossing";
  const showDeer = sign.id === "deer-crossing";
  const showOfficer = !isCorrect && (chaos > 0.45 || ["stop", "one-way", "speed-limit"].includes(sign.id));
  const crash = !isCorrect && chaos > 0.52;
  const nearMiss = !isCorrect && !crash;

  return `
    <div class="cross-road"></div>
    <div class="crosswalk"></div>
    <div class="scene-sign">
      ${renderSignArt(sign, true)}
      <div class="sign-post"></div>
    </div>
    ${vehicle(`sim-vehicle ${isCorrect ? "follow" : `ignore ${crash ? "crash" : "safe"}`}`)}
    ${vehicle(`traffic-vehicle ${isCorrect || nearMiss ? "safe" : "crash"}`)}
    ${showPedestrian ? pedestrian(isCorrect ? "walk" : "danger") : ""}
    ${showOfficer ? officer(true) : officer(false)}
    <div class="outcome-banner">
      ${showTrain ? "Railroad lights are active - trains always have priority." : ""}
      ${showWorker ? "Cones and a worker make the temporary route obvious." : ""}
      ${showBike ? "A bicyclist is crossing where the driver must scan carefully." : ""}
      ${showDeer ? "Wildlife can move suddenly, so speed control matters." : ""}
      ${crash ? "Impact! The ignored sign created a real conflict." : nearMiss ? "Near miss. Nobody was hit this time, but the choice was unsafe." : "Safe spacing keeps everyone predictable."}
    </div>
  `;
}

function outcomeText(sign, isCorrect, chaos) {
  if (isCorrect) {
    return {
      badge: "Safe outcome",
      text: sign.correct
    };
  }

  const wentWrong = chaos > 0.52;
  return {
    badge: wentWrong ? "Danger outcome" : "Near miss",
    text: wentWrong ? `${sign.incorrect} ${sign.risk}` : `${sign.incorrect} This time it becomes a scary near miss, which is still a failure to follow the sign.`
  };
}

function renderSimulator() {
  const sign = currentSign();
  const isCorrect = state.outcome === "correct";
  const chaos = Number.parseFloat(simScene.dataset.chaos || "0.7");
  const outcome = outcomeText(sign, isCorrect, chaos);

  simulatorTitle.textContent = `${sign.name}: ${sign.scenario}`;
  simulatorDescription.textContent = outcome.text;
  outcomeBadge.textContent = outcome.badge;
  outcomeBadge.className = `outcome-badge ${isCorrect ? "safe" : chaos > 0.52 ? "danger" : "warning"}`;
  simScene.dataset.mode = state.outcome;
  simScene.innerHTML = renderSceneElements(sign, isCorrect, chaos);
  simScene.classList.remove("is-running");
  window.requestAnimationFrame(() => simScene.classList.add("is-running"));
}

function selectSign(signId) {
  state.currentSignId = signId;
  state.outcome = "correct";
  simScene.dataset.chaos = "0.7";
  renderSignGrid();
  renderLesson();
  renderSimulator();
}

function quizPool() {
  return [
    {
      sign: signs.find((sign) => sign.id === "yield"),
      prompt: "You see this sign while entering a busy road. What should you do?",
      answer: "Slow down and wait for a safe gap.",
      options: ["Speed up to match traffic immediately.", "Slow down and wait for a safe gap.", "Stop only if a police officer is visible.", "Drive on the shoulder."]
    },
    {
      sign: signs.find((sign) => sign.id === "school-zone"),
      prompt: "What is the safest response near this sign?",
      answer: "Slow down and watch for children.",
      options: ["Honk so children move faster.", "Maintain highway speed.", "Slow down and watch for children.", "Stop in the crosswalk."]
    },
    {
      sign: signs.find((sign) => sign.id === "do-not-enter"),
      prompt: "What does this sign tell a driver?",
      answer: "Do not drive into that road or ramp.",
      options: ["Parking is not allowed.", "Do not drive into that road or ramp.", "The lane ends soon.", "Only trucks may enter."]
    },
    {
      sign: signs.find((sign) => sign.id === "slippery"),
      prompt: "Why should drivers slow down here?",
      answer: "The vehicle may lose traction when the road is wet.",
      options: ["The road has no speed limit.", "A hospital is nearby.", "The vehicle may lose traction when the road is wet.", "Pedestrians always have a tunnel."]
    },
    {
      sign: signs.find((sign) => sign.id === "walk-signal"),
      prompt: "When should a pedestrian start crossing?",
      answer: "When the WALK symbol or message is showing.",
      options: ["Any time traffic looks far away.", "Only after the countdown reaches zero.", "When the WALK symbol or message is showing.", "When a car waves from any lane."]
    }
  ];
}

function renderQuiz() {
  const questions = quizPool();
  const question = questions[state.quizIndex % questions.length];
  quizQuestion.innerHTML = `
    ${renderSignArt(question.sign, true)}
    <div>
      <p class="eyebrow">Question ${state.quizIndex + 1}</p>
      <h3>${question.prompt}</h3>
    </div>
  `;
  quizOptions.innerHTML = question.options
    .map((option) => `<button class="quiz-option" data-answer="${option}">${option}</button>`)
    .join("");
  quizFeedback.textContent = "Choose the best answer.";
  quizFeedback.className = "quiz-feedback";
  quizScore.textContent = `Score: ${state.score}/${state.quizIndex}`;
  state.answered = false;
}

function answerQuiz(answer) {
  if (state.answered) return;
  const question = quizPool()[state.quizIndex % quizPool().length];
  const isCorrect = answer === question.answer;
  state.answered = true;
  if (isCorrect) state.score += 1;

  quizOptions.querySelectorAll("button").forEach((button) => {
    const option = button.dataset.answer;
    button.disabled = true;
    if (option === question.answer) button.classList.add("correct");
    if (option === answer && !isCorrect) button.classList.add("wrong");
  });

  quizFeedback.textContent = isCorrect
    ? "Correct. That choice matches the sign's purpose."
    : `Not quite. Best answer: ${question.answer}`;
  quizFeedback.className = `quiz-feedback ${isCorrect ? "correct" : "incorrect"}`;
  quizScore.textContent = `Score: ${state.score}/${state.quizIndex + 1}`;
}

filterBar.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  state.filter = button.dataset.filter;
  renderFilters();
  renderSignGrid();
});

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderSignGrid();
});

signGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-sign]");
  if (card) selectSign(card.dataset.sign);
});

signGrid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest("[data-sign]");
  if (card) {
    event.preventDefault();
    selectSign(card.dataset.sign);
  }
});

runCorrect.addEventListener("click", () => {
  state.outcome = "correct";
  simScene.dataset.chaos = "0.7";
  renderSimulator();
});

runIncorrect.addEventListener("click", () => {
  state.outcome = "incorrect";
  simScene.dataset.chaos = Math.random().toFixed(2);
  renderSimulator();
});

quizOptions.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-answer]");
  if (button) answerQuiz(button.dataset.answer);
});

nextQuestion.addEventListener("click", () => {
  state.quizIndex += 1;
  renderQuiz();
});

renderFilters();
renderSignGrid();
renderLesson();
renderSimulator();
renderQuiz();
