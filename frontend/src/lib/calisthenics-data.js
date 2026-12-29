// Curated calisthenics exercise pack — fills the gaps in the upstream gym-heavy dataset
// (rings, parallettes, bar progressions, levers, planche, handstand, L-sit, core & bodyweight legs).
// IDs are prefixed with "cal_" so they never collide with upstream 4-digit ids or user custom ids ("c...").
// Every muscle name matches ALIAS in lib/muscles.js so the body map shades accurately.

export const CALISTHENICS_EX = [
  // ── Pull-up & Bar ──────────────────────────────────────────────────────────
  {
    id: 'cal_dead_hang',
    n: 'dead hang',
    bp: 'lower arms',
    eq: 'pull-up bar',
    tg: 'forearms',
    sm: ['lats', 'shoulders', 'upper back'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 45,
    gear: ['pull-up bar', 'body weight'],
    st: [
      'Grip an overhead pull-up bar with palms facing away, hands shoulder-width apart.',
      'Step off the support and let your body hang with straight arms and relaxed or gently engaged shoulders.',
      'Keep your ribs stacked over your pelvis without swinging, and hold for the target duration.'
    ]
  },
  {
    id: 'cal_negative_pullup',
    n: 'negative pull-up',
    bp: 'back',
    eq: 'pull-up bar',
    tg: 'lats',
    sm: ['biceps', 'upper back', 'forearms'],
    cal: true,
    gear: ['pull-up bar', 'body weight'],
    st: [
      'Use a box or jump gently to start at the top of a pull-up with your chin clear of the bar.',
      'Pack your shoulders down and brace your core.',
      'Lower yourself smoothly over 4–5 seconds until your arms reach a full dead hang at the bottom.'
    ]
  },
  {
    id: 'cal_chest_to_bar',
    n: 'chest-to-bar pull-up',
    bp: 'back',
    eq: 'pull-up bar',
    tg: 'lats',
    sm: ['upper back', 'biceps', 'forearms'],
    cal: true,
    gear: ['pull-up bar', 'body weight'],
    st: [
      'Hang from a pull-up bar with a shoulder-width overhand grip and depressed shoulder blades.',
      'Pull strongly and drive your elbows down and back until your lower chest touches the bar.',
      'Pause briefly at the top without kipping, then lower with control to full arm extension.'
    ]
  },
  {
    id: 'cal_explosive_pullup',
    n: 'explosive high pull-up',
    bp: 'back',
    eq: 'pull-up bar',
    tg: 'lats',
    sm: ['upper back', 'biceps', 'forearms', 'core'],
    cal: true,
    gear: ['pull-up bar', 'body weight'],
    st: [
      'Start from an active hang on a straight bar with a firm overhand grip.',
      'Initiate a fast, powerful pull aiming to bring your sternum or upper abs toward the bar.',
      'Lower all the way down under control and reset completely before each rep.'
    ]
  },
  {
    id: 'cal_weighted_pullup',
    n: 'weighted pull-up',
    bp: 'back',
    eq: 'weight vest',
    tg: 'lats',
    sm: ['biceps', 'upper back', 'forearms'],
    cal: true,
    gear: ['pull-up bar', 'weight vest', 'weighted'],
    st: [
      'Attach added load with a dip belt or weight vest and take an overhand grip on the bar.',
      'From a full dead hang, depress your scapulae and pull until your chin clears the bar.',
      'Lower smoothly to straight arms without swinging.'
    ]
  },
  {
    id: 'cal_false_grip_hang',
    n: 'false grip hang',
    bp: 'lower arms',
    eq: 'gymnastic rings',
    tg: 'forearms',
    sm: ['lats', 'biceps'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 20,
    gear: ['gymnastic rings', 'pull-up bar', 'body weight'],
    st: [
      'Set the heel of each palm over the top of the rings or bar with wrists flexed sharply.',
      'Gradually take your weight onto your hands while keeping the wrists curled over the support.',
      'Hold steady with straight arms for the target duration.'
    ]
  },
  {
    id: 'cal_false_grip_pullup',
    n: 'false grip pull-up',
    bp: 'back',
    eq: 'gymnastic rings',
    tg: 'lats',
    sm: ['biceps', 'forearms', 'upper back'],
    cal: true,
    gear: ['gymnastic rings', 'pull-up bar', 'body weight'],
    st: [
      'Establish a secure false grip with your wrists resting over the rings or straight bar.',
      'Pull your hands to your lower chest while keeping elbows close to your ribs and wrists flexed.',
      'Lower slowly back to a full false-grip hang without losing wrist position.'
    ]
  },
  {
    id: 'cal_negative_muscleup',
    n: 'negative muscle-up',
    bp: 'back',
    eq: 'pull-up bar',
    tg: 'lats',
    sm: ['chest', 'triceps', 'shoulders', 'forearms'],
    cal: true,
    gear: ['pull-up bar', 'gymnastic rings', 'body weight'],
    st: [
      'Start locked out in top support above the bar or rings.',
      'Lower slowly into the bottom of a straight-bar or ring dip, leaning your chest forward.',
      'Control the transition back around the bar/rings into a hang as slowly as possible.'
    ]
  },

  // ── Gymnastic Rings ────────────────────────────────────────────────────────
  {
    id: 'cal_ring_row',
    n: 'ring row',
    bp: 'back',
    eq: 'gymnastic rings',
    tg: 'upper back',
    sm: ['lats', 'biceps', 'forearms', 'core'],
    cal: true,
    gear: ['gymnastic rings', 'body weight'],
    st: [
      'Set rings around waist height, grip them, and walk your feet forward into a rigid straight body line.',
      'Pull the rings to your ribs while squeezing your shoulder blades together.',
      'Pause at the top with hands close to your sides, then lower to full extension.'
    ]
  },
  {
    id: 'cal_ring_support',
    n: 'ring support hold',
    bp: 'chest',
    eq: 'gymnastic rings',
    tg: 'pectorals',
    sm: ['triceps', 'shoulders', 'core'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 30,
    gear: ['gymnastic rings', 'body weight'],
    st: [
      'Press up to straight arms on gymnastic rings with straps clear of your forearms.',
      'Depress your shoulders away from your ears, lock your elbows, and keep the rings close to your hips.',
      'Hold a clean hollow body position for the target duration.'
    ]
  },
  {
    id: 'cal_ring_rto_support',
    n: 'ring turned-out (RTO) support hold',
    bp: 'chest',
    eq: 'gymnastic rings',
    tg: 'pectorals',
    sm: ['biceps', 'shoulders', 'triceps', 'core'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 25,
    gear: ['gymnastic rings', 'body weight'],
    st: [
      'Lock out in a stable ring support hold with depressed shoulders and straight elbows.',
      'Rotate both rings outward 45–90 degrees so your palms face forward while keeping arms locked.',
      'Maintain full-body tension without letting the rings drift behind your hips.'
    ]
  },
  {
    id: 'cal_ring_pushup',
    n: 'ring push-up',
    bp: 'chest',
    eq: 'gymnastic rings',
    tg: 'pectorals',
    sm: ['triceps', 'shoulders', 'core'],
    cal: true,
    gear: ['gymnastic rings', 'body weight'],
    st: [
      'Set rings low near the floor and assume a rigid plank position with arms straight.',
      'Lower your chest between the rings with elbows tracking ~45 degrees from your torso.',
      'Press back to lockout and turn the rings slightly outward at the top.'
    ]
  },
  {
    id: 'cal_ring_pullup',
    n: 'ring pull-up',
    bp: 'back',
    eq: 'gymnastic rings',
    tg: 'lats',
    sm: ['biceps', 'upper back', 'forearms'],
    cal: true,
    gear: ['gymnastic rings', 'body weight'],
    st: [
      'Hang from gymnastic rings with arms fully extended and shoulders engaged.',
      'Pull your chest toward the rings, allowing your wrists to rotate naturally from pronated to neutral or supinated.',
      'Lower slowly to full arm extension with controlled rotation.'
    ]
  },
  {
    id: 'cal_ring_muscleup',
    n: 'ring muscle-up',
    bp: 'back',
    eq: 'gymnastic rings',
    tg: 'lats',
    sm: ['chest', 'triceps', 'shoulders', 'forearms'],
    cal: true,
    gear: ['gymnastic rings', 'body weight'],
    st: [
      'Start in a strict false-grip hang on the rings.',
      'Pull the rings tight to your sternum, then roll your shoulders aggressively forward over the rings into deep dip bottom.',
      'Press straight up to a locked ring support hold.'
    ]
  },
  {
    id: 'cal_ring_facepull',
    n: 'ring face pull',
    bp: 'shoulders',
    eq: 'gymnastic rings',
    tg: 'delts',
    sm: ['upper back', 'traps', 'biceps'],
    cal: true,
    gear: ['gymnastic rings', 'body weight'],
    st: [
      'Lean back holding gymnastic rings at chest height with straight arms and a braced body.',
      'Pull the rings toward your temples while flaring elbows high and externally rotating your shoulders.',
      'Pause with shoulder blades squeezed, then return slowly to straight arms.'
    ]
  },
  {
    id: 'cal_ring_fly',
    n: 'ring chest fly',
    bp: 'chest',
    eq: 'gymnastic rings',
    tg: 'pectorals',
    sm: ['shoulders', 'biceps', 'core'],
    cal: true,
    gear: ['gymnastic rings', 'body weight'],
    st: [
      'Set rings low and enter a plank with a slight bend in your elbows.',
      'Open your arms smoothly out to the sides until you feel a controlled stretch across your chest.',
      'Squeeze your chest to bring the rings back together under your shoulders.'
    ]
  },
  {
    id: 'cal_ring_rollout',
    n: 'ring ab rollout',
    bp: 'waist',
    eq: 'gymnastic rings',
    tg: 'abs',
    sm: ['lats', 'shoulders', 'lower back'],
    cal: true,
    gear: ['gymnastic rings', 'body weight'],
    st: [
      'Stand or kneel behind low rings with arms straight, pelvis tucked into a hollow position.',
      'Lean forward and extend your arms overhead while keeping your lower back flat.',
      'Pull back to the start position using your abs and lats.'
    ]
  },

  // ── Dips & Parallettes ─────────────────────────────────────────────────────
  {
    id: 'cal_dip_support',
    n: 'parallel bar support hold',
    bp: 'chest',
    eq: 'dip bars',
    tg: 'pectorals',
    sm: ['triceps', 'shoulders', 'core'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 30,
    gear: ['dip bars', 'parallettes', 'body weight'],
    st: [
      'Press to straight arms on parallel bars with shoulders pushed strongly down away from your ears.',
      'Engage your glutes and abs to hold a clean vertical line.',
      'Hold steady for the target duration without shrugging.'
    ]
  },
  {
    id: 'cal_band_dip',
    n: 'band-assisted dip',
    bp: 'chest',
    eq: 'band',
    tg: 'pectorals',
    sm: ['triceps', 'shoulders'],
    cal: true,
    gear: ['dip bars', 'band', 'body weight'],
    st: [
      'Loop a resistance band across both parallel bars and place your knees or feet inside it.',
      'Lower with control until your shoulders dip slightly below your elbows.',
      'Press cleanly back to straight-arm lockout.'
    ]
  },
  {
    id: 'cal_negative_dip',
    n: 'negative parallel bar dip',
    bp: 'chest',
    eq: 'dip bars',
    tg: 'pectorals',
    sm: ['triceps', 'shoulders'],
    cal: true,
    gear: ['dip bars', 'body weight'],
    st: [
      'Start locked out at the top of the parallel bars with shoulders depressed.',
      'Lower smoothly over 4–5 seconds until your upper arms pass parallel to the bars.',
      'Step off cleanly, reset at the top, and repeat.'
    ]
  },
  {
    id: 'cal_weighted_dip',
    n: 'weighted parallel bar dip',
    bp: 'chest',
    eq: 'weight vest',
    tg: 'pectorals',
    sm: ['triceps', 'shoulders'],
    cal: true,
    gear: ['dip bars', 'weight vest', 'weighted'],
    st: [
      'Secure extra load with a dip belt or weight vest and lock out on parallel bars.',
      'Lean slightly forward and descend under control until elbows reach at least 90 degrees.',
      'Drive up to full lockout without shrugging.'
    ]
  },
  {
    id: 'cal_parallette_pushup',
    n: 'deep parallette push-up',
    bp: 'chest',
    eq: 'parallettes',
    tg: 'pectorals',
    sm: ['triceps', 'shoulders', 'core'],
    cal: true,
    gear: ['parallettes', 'body weight'],
    st: [
      'Grip parallettes shoulder-width apart in a rigid hollow-body plank.',
      'Lower your chest past the level of your hands for an extended range of motion.',
      'Press smoothly back to full lockout and protract your shoulders slightly at the top.'
    ]
  },

  // ── Push-up & Planche ──────────────────────────────────────────────────────
  {
    id: 'cal_pseudo_planche_pushup',
    n: 'pseudo planche push-up',
    bp: 'shoulders',
    eq: 'body weight',
    tg: 'delts',
    sm: ['pectorals', 'triceps', 'core', 'forearms'],
    cal: true,
    gear: ['body weight', 'parallettes'],
    st: [
      'Place hands near your hips with fingers turned slightly outward and protract your shoulder blades.',
      'Lean your shoulders well forward past your wrists while keeping your body hollow.',
      'Lower and press back up while maintaining the forward shoulder lean throughout every rep.'
    ]
  },
  {
    id: 'cal_crow_stand',
    n: 'crow stand (frog stand)',
    bp: 'shoulders',
    eq: 'body weight',
    tg: 'delts',
    sm: ['core', 'forearms', 'triceps'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 30,
    gear: ['body weight', 'parallettes'],
    st: [
      'Squat down and place your hands shoulder-width on the floor with fingers spread wide.',
      'Rest your knees on the backs of your upper arms and lean forward until your feet lift off.',
      'Balance by pressing gently through your fingertips and hold steady.'
    ]
  },
  {
    id: 'cal_tuck_planche',
    n: 'tuck planche',
    bp: 'shoulders',
    eq: 'parallettes',
    tg: 'delts',
    sm: ['pectorals', 'core', 'forearms', 'triceps'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 20,
    gear: ['parallettes', 'body weight'],
    st: [
      'Grip parallettes or the floor with locked elbows and strongly protracted, depressed shoulders.',
      'Lean forward until your shoulders sit ahead of your hands and lift your tucked knees off the ground.',
      'Keep your hips level with your shoulders and elbows completely straight.'
    ]
  },
  {
    id: 'cal_adv_tuck_planche',
    n: 'advanced tuck planche',
    bp: 'shoulders',
    eq: 'parallettes',
    tg: 'delts',
    sm: ['pectorals', 'core', 'forearms', 'triceps'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 15,
    gear: ['parallettes', 'body weight'],
    st: [
      'Enter a straight-arm tuck planche with maximal scapular protraction.',
      'Open your hip angle so your back flattens horizontally and your knees move behind your hips.',
      'Lean further forward to balance the shifted center of mass and hold with locked arms.'
    ]
  },

  // ── Handstand & HSPU ───────────────────────────────────────────────────────
  {
    id: 'cal_pike_pushup',
    n: 'pike push-up',
    bp: 'shoulders',
    eq: 'body weight',
    tg: 'delts',
    sm: ['triceps', 'upper chest', 'core'],
    cal: true,
    gear: ['body weight', 'parallettes'],
    st: [
      'Start in an inverted-V pike position with hands shoulder-width apart and hips stacked high.',
      'Shift forward as you lower the crown of your head in front of your hands (forming a tripod).',
      'Press back up and push your head through your arms to full overhead lockout.'
    ]
  },
  {
    id: 'cal_elevated_pike_pushup',
    n: 'elevated pike push-up',
    bp: 'shoulders',
    eq: 'body weight',
    tg: 'delts',
    sm: ['triceps', 'upper chest', 'core'],
    cal: true,
    gear: ['body weight', 'parallettes'],
    st: [
      'Place your feet on a box or bench so your torso is nearly vertical over your hands.',
      'Lower your head forward of your hands with elbows tucked ~45 degrees.',
      'Press straight back to full overhead extension.'
    ]
  },
  {
    id: 'cal_wall_handstand',
    n: 'chest-to-wall handstand hold',
    bp: 'shoulders',
    eq: 'wall',
    tg: 'delts',
    sm: ['traps', 'core', 'forearms', 'triceps'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 45,
    gear: ['wall', 'body weight'],
    st: [
      'Walk your feet up a wall facing it until your hands sit close to the wall and your body is stacked vertically.',
      'Push tall through your shoulders, tuck your ribs down, and squeeze your glutes.',
      'Hold a clean straight line with only your toes lightly touching the wall.'
    ]
  },
  {
    id: 'cal_wall_hspu_neg',
    n: 'wall handstand push-up negative',
    bp: 'shoulders',
    eq: 'wall',
    tg: 'delts',
    sm: ['triceps', 'traps', 'core'],
    cal: true,
    gear: ['wall', 'body weight', 'parallettes'],
    st: [
      'Set up in a stable chest-to-wall or back-to-wall handstand with arms locked.',
      'Lower yourself smoothly over 4–5 seconds until your head touches a mat in front of your hands.',
      'Come down safely, reset at the top, and repeat.'
    ]
  },
  {
    id: 'cal_wall_hspu',
    n: 'wall handstand push-up',
    bp: 'shoulders',
    eq: 'wall',
    tg: 'delts',
    sm: ['triceps', 'traps', 'core'],
    cal: true,
    gear: ['wall', 'body weight', 'parallettes'],
    st: [
      'Start locked out in a braced wall handstand with hands slightly wider than shoulder width.',
      'Lower with control until your head lightly taps the floor ahead of your hands.',
      'Drive through your palms to press back to full overhead lockout.'
    ]
  },

  // ── Front Lever & Back Lever ───────────────────────────────────────────────
  {
    id: 'cal_tuck_fl',
    n: 'tuck front lever',
    bp: 'back',
    eq: 'pull-up bar',
    tg: 'lats',
    sm: ['upper back', 'abs', 'forearms'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 20,
    gear: ['pull-up bar', 'gymnastic rings', 'body weight'],
    st: [
      'Hang from a bar or rings with straight arms and pull your shoulder blades down and back.',
      'Tuck your knees tightly to your chest and pull your hips up until your back is parallel to the floor.',
      'Keep arms locked straight and hold steady.'
    ]
  },
  {
    id: 'cal_adv_tuck_fl',
    n: 'advanced tuck front lever',
    bp: 'back',
    eq: 'pull-up bar',
    tg: 'lats',
    sm: ['upper back', 'abs', 'forearms'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 15,
    gear: ['pull-up bar', 'gymnastic rings', 'body weight'],
    st: [
      'Enter a straight-arm tuck front lever with your back flat and parallel to the floor.',
      'Extend your knees away from your chest until your thighs are perpendicular to your torso (90° hips).',
      'Maintain depressed shoulders and fully straight elbows.'
    ]
  },
  {
    id: 'cal_straddle_fl',
    n: 'straddle front lever',
    bp: 'back',
    eq: 'pull-up bar',
    tg: 'lats',
    sm: ['upper back', 'abs', 'glutes', 'forearms'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 12,
    gear: ['pull-up bar', 'gymnastic rings', 'body weight'],
    st: [
      'From an inverted hang with straight arms, open your legs wide into a straddle.',
      'Lower cleanly until your torso and hips are horizontal and parallel to the ground.',
      'Drive the bar toward your hips with locked arms and hold.'
    ]
  },
  {
    id: 'cal_tuck_fl_row',
    n: 'tuck front lever row',
    bp: 'back',
    eq: 'pull-up bar',
    tg: 'upper back',
    sm: ['lats', 'biceps', 'abs', 'forearms'],
    cal: true,
    gear: ['pull-up bar', 'gymnastic rings', 'body weight'],
    st: [
      'Establish a horizontal tuck front lever with straight arms.',
      'Row your hips and torso upward until your elbows drive behind your back and hips near the bar.',
      'Lower with control back into a full straight-arm tuck front lever.'
    ]
  },
  {
    id: 'cal_tuck_bl',
    n: 'tuck back lever',
    bp: 'back',
    eq: 'gymnastic rings',
    tg: 'upper back',
    sm: ['shoulders', 'biceps', 'core', 'lower back'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 20,
    gear: ['gymnastic rings', 'pull-up bar', 'body weight'],
    st: [
      'Pass through an inverted hang into a tucked German hang with straight arms.',
      'Raise your tucked hips until your back is flat and parallel to the floor, palms facing down or forward.',
      'Keep elbows locked and brace your core — progress cautiously to respect biceps tendons.'
    ]
  },
  {
    id: 'cal_straddle_bl',
    n: 'straddle back lever',
    bp: 'back',
    eq: 'gymnastic rings',
    tg: 'upper back',
    sm: ['shoulders', 'biceps', 'core', 'glutes'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 12,
    gear: ['gymnastic rings', 'pull-up bar', 'body weight'],
    st: [
      'From an inverted hang, open into a wide straddle with straight arms.',
      'Lower smoothly until your torso and legs form a horizontal line facing the floor.',
      'Squeeze glutes and core while keeping arms straight.'
    ]
  },

  // ── L-Sit & Core ───────────────────────────────────────────────────────────
  {
    id: 'cal_hollow_body',
    n: 'hollow body hold',
    bp: 'waist',
    eq: 'body weight',
    tg: 'abs',
    sm: ['hip flexors', 'quadriceps'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 45,
    gear: ['body weight'],
    st: [
      'Lie on your back and press your lower back firmly into the floor with ribs tucked down.',
      'Lift your shoulder blades and straight legs just off the ground, arms extended overhead or by your sides.',
      'Hold without letting your lower back arch off the floor.'
    ]
  },
  {
    id: 'cal_arch_body',
    n: 'arch body hold (superman)',
    bp: 'back',
    eq: 'body weight',
    tg: 'spine',
    sm: ['glutes', 'hamstrings', 'upper back'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 45,
    gear: ['body weight'],
    st: [
      'Lie face down with arms extended overhead and legs straight together.',
      'Squeeze your glutes and upper back to lift your chest, arms, and thighs off the floor.',
      'Hold smoothly while breathing steadily.'
    ]
  },
  {
    id: 'cal_tuck_lsit',
    n: 'tuck l-sit',
    bp: 'waist',
    eq: 'parallettes',
    tg: 'abs',
    sm: ['hip flexors', 'triceps', 'shoulders'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 20,
    gear: ['parallettes', 'dip bars', 'body weight'],
    st: [
      'Place hands on parallettes or the floor beside your hips and lock out your arms.',
      'Push your shoulders hard down away from your ears and lift your hips and tucked knees off the ground.',
      'Keep your torso upright and hold steady.'
    ]
  },
  {
    id: 'cal_one_leg_lsit',
    n: 'one-leg l-sit',
    bp: 'waist',
    eq: 'parallettes',
    tg: 'abs',
    sm: ['hip flexors', 'quadriceps', 'triceps', 'shoulders'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 20,
    gear: ['parallettes', 'dip bars', 'body weight'],
    st: [
      'Press into a strong straight-arm tuck L-sit with depressed shoulders.',
      'Extend one leg straight out parallel to the floor while keeping the other tucked.',
      'Hold for half the set or alternate legs each set.'
    ]
  },
  {
    id: 'cal_pbar_lsit',
    n: 'parallel bar l-sit',
    bp: 'waist',
    eq: 'dip bars',
    tg: 'abs',
    sm: ['hip flexors', 'quadriceps', 'triceps', 'shoulders'],
    cal: true,
    defaultMode: 'time',
    defaultSec: 20,
    gear: ['dip bars', 'parallettes', 'body weight'],
    st: [
      'Support yourself on parallel bars or parallettes with locked elbows and depressed shoulders.',
      'Raise both straight legs together until parallel to the ground, toes pointed.',
      'Keep hips slightly forward and hold with clean posture.'
    ]
  },
  {
    id: 'cal_tuck_dragon_flag',
    n: 'tuck dragon flag',
    bp: 'waist',
    eq: 'body weight',
    tg: 'abs',
    sm: ['lats', 'hip flexors', 'lower back'],
    cal: true,
    gear: ['body weight'],
    st: [
      'Lie on a bench or floor gripping a sturdy anchor behind your head.',
      'Tuck your knees and press up onto your upper shoulders (never your neck), bracing your core.',
      'Lower your tucked torso slowly toward the bench without letting your hips sag, then pull back up.'
    ]
  },
  {
    id: 'cal_dragon_flag',
    n: 'dragon flag',
    bp: 'waist',
    eq: 'body weight',
    tg: 'abs',
    sm: ['lats', 'hip flexors', 'glutes', 'lower back'],
    cal: true,
    gear: ['body weight'],
    st: [
      'Grip a solid anchor behind your head and lift your straight body up onto your upper back.',
      'Keeping a rigid straight line from shoulders to toes, lower slowly until just above the surface.',
      'Pull cleanly back up without breaking at the hips.'
    ]
  },

  // ── Bodyweight Lower Body ──────────────────────────────────────────────────
  {
    id: 'cal_bw_squat',
    n: 'bodyweight deep squat',
    bp: 'upper legs',
    eq: 'body weight',
    tg: 'quads',
    sm: ['glutes', 'hamstrings', 'calves'],
    cal: true,
    gear: ['body weight'],
    st: [
      'Stand shoulder-width apart with toes turned slightly outward.',
      'Sit down with control until your hip crease drops well below your knees, keeping heels planted.',
      'Drive evenly through your feet back to full hip extension.'
    ]
  },
  {
    id: 'cal_bulgarian_split_squat',
    n: 'bulgarian split squat',
    bp: 'upper legs',
    eq: 'body weight',
    tg: 'quads',
    sm: ['glutes', 'hamstrings', 'core'],
    cal: true,
    gear: ['body weight', 'weight vest', 'weighted'],
    st: [
      'Rest the top of your back foot on a bench or box behind you and take a comfortable stride forward.',
      'Lower your back knee toward the floor while keeping your front shin controlled and torso tall.',
      'Drive up through your front foot; perform equal reps on both legs.'
    ]
  },
  {
    id: 'cal_cossack_squat',
    n: 'cossack squat',
    bp: 'upper legs',
    eq: 'body weight',
    tg: 'adductors',
    sm: ['quads', 'glutes', 'hamstrings'],
    cal: true,
    gear: ['body weight'],
    st: [
      'Take a wide stance with toes angled slightly out.',
      'Shift your weight onto one leg and sink deep while the opposite leg stays straight with toes pointing up.',
      'Push back to center and alternate sides under control.'
    ]
  },
  {
    id: 'cal_assisted_pistol',
    n: 'assisted pistol squat',
    bp: 'upper legs',
    eq: 'body weight',
    tg: 'quads',
    sm: ['glutes', 'hamstrings', 'calves', 'core'],
    cal: true,
    gear: ['body weight', 'gymnastic rings'],
    st: [
      'Hold a ring strap, post, or doorframe lightly for balance and extend one leg forward.',
      'Sit all the way down on your standing leg with heel flat, using only minimal arm help to stand back up.',
      'Match reps on both legs.'
    ]
  },
  {
    id: 'cal_shrimp_squat',
    n: 'shrimp squat',
    bp: 'upper legs',
    eq: 'body weight',
    tg: 'quads',
    sm: ['glutes', 'hamstrings'],
    cal: true,
    gear: ['body weight'],
    st: [
      'Stand on one leg and hold your rear foot behind your glute with one hand.',
      'Lower slowly until your rear knee gently kisses a soft mat on the floor without bouncing.',
      'Drive straight back up on the standing leg and repeat on the other side.'
    ]
  },
  {
    id: 'cal_nordic_curl',
    n: 'nordic hamstring curl',
    bp: 'upper legs',
    eq: 'body weight',
    tg: 'hamstrings',
    sm: ['glutes', 'calves', 'lower back'],
    cal: true,
    gear: ['body weight', 'band'],
    st: [
      'Kneel on a padded surface with your ankles anchored securely under a bar, strap, or partner.',
      'Keep hips fully extended and lower your torso forward as slowly as possible using your hamstrings.',
      'Catch yourself gently with your hands at the bottom, push back lightly, and pull up with your hamstrings.'
    ]
  }
]
