/* 波動干涉：程差與相長／相消。不要改已核準的科學模型與畫法。 */
(function (root) {
  "use strict";

  var TOL = 0.05;
  var MIN_SRC = 0.8;
  var X_MIN = -4, X_MAX = 32, Y_MIN = -13, Y_MAX = 13;
  var DEF_LAM = 2, DEF_A = 6, DEF_PX = 16, DEF_PY = 0;
  var AMP = 1;
  var SPEED = 4;
  var OBSERVE_X = 1.2;

  function roundTo(x, n) {
    var f = Math.pow(10, n);
    return Math.round(x * f) / f;
  }
  function fmt(x, n) {
    return roundTo(x, n).toFixed(n);
  }
  function classifyAbsDeltaOverLambda(x) {
    var nearestInt = Math.round(x);
    var distInt = Math.abs(x - nearestInt);
    var nearestHalf = Math.round(x - 0.5) + 0.5;
    var distHalf = Math.abs(x - nearestHalf);
    if (distInt < TOL) return "constructive";
    if (distHalf < TOL) return "destructive";
    return "between";
  }
  function formatAbsDeltaOverLambda(x, type) {
    var two = roundTo(x, 2);
    var looksInt = Math.abs(two - Math.round(two)) < 1e-9;
    var looksHalf = Math.abs(two * 2 - Math.round(two * 2)) < 1e-9 && !looksInt;
    var need3 = false;
    if (type === "constructive" && !looksInt) need3 = true;
    if (type === "destructive" && !looksHalf) need3 = true;
    if (type === "between" && (looksInt || looksHalf)) need3 = true;
    return need3 ? fmt(x, 3) : fmt(x, 2);
  }
  function planarDistances(px, py, s1x, s1y, s2x, s2y) {
    var r1 = Math.hypot(px - s1x, py - s1y);
    var r2 = Math.hypot(px - s2x, py - s2y);
    var delta = r2 - r1;
    return { r1: r1, r2: r2, delta: delta, absDelta: Math.abs(delta) };
  }
  function instantDisplacement(r1, r2, k, wt, amp) {
    amp = amp == null ? AMP : amp;
    return amp * (Math.cos(k * r1 - wt) + Math.cos(k * r2 - wt));
  }
  function envelopeAmplitude(delta, lambda, amp) {
    amp = amp == null ? AMP : amp;
    return Math.abs(2 * amp * Math.cos(Math.PI * delta / lambda));
  }
  function sourcePositions(a) {
    return { s1x: 0, s1y: a / 2, s2x: 0, s2y: -a / 2 };
  }
  function classifyAtPoint(px, py, a, lambda) {
    var s = sourcePositions(a);
    var d = planarDistances(px, py, s.s1x, s.s1y, s.s2x, s.s2y);
    var ratio = d.absDelta / lambda;
    var type = classifyAbsDeltaOverLambda(ratio);
    return {
      r1: d.r1,
      r2: d.r2,
      delta: d.delta,
      absDelta: d.absDelta,
      ratio: ratio,
      type: type,
      displayRatio: formatAbsDeltaOverLambda(ratio, type)
    };
  }

  var Model = {
    TOL: TOL,
    classifyAbsDeltaOverLambda: classifyAbsDeltaOverLambda,
    formatAbsDeltaOverLambda: formatAbsDeltaOverLambda,
    planarDistances: planarDistances,
    instantDisplacement: instantDisplacement,
    envelopeAmplitude: envelopeAmplitude,
    sourcePositions: sourcePositions,
    classifyAtPoint: classifyAtPoint,
    roundTo: roundTo,
    fmt: fmt
  };
  root.WaveInterferenceModel = Model;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = Model;
  }
  if (typeof document === "undefined") return;

  var STR = {
    zh: {
      langBtn: "English",
      langAria: "切換為英文",
      course: "高中物理　必修 III 波動　核心",
      official: "官方紀錄以現行課程為準；諮詢稿只作備課對照。",
      extBanner: "延展——不是核心必學",
      title: "波動干涉：程差與相長／相消",
      introA: "兩個相干源（coherent sources）發出的波疊加（superposition）後，會在不同位置出現相長干涉（constructive interference）或相消干涉（destructive interference）。",
      needMode: "請先選擇使用模式，然後按「開始」。",
      modeDemoTitle: "教師／接待示範",
      modeDemoDesc: "適合投影。讀數較大，疊加提醒可跳過。",
      modeStudentTitle: "學生自行探索",
      modeStudentDesc: "自行拖動觀察點，讀出程差（path difference）並判斷干涉類型。不需登入。",
      start: "開始",
      reset: "重設",
      end: "結束",
      kbdA: "鍵盤：Tab 移動焦點；開始後可用按鈕或快捷鍵切換語文、重設、切換俯視／3D。",
      titleB: "疊加提醒",
      introB: "兩列短脈衝相遇時，同向疊加會變大，反向疊加會變小或抵消。這是疊加（superposition）。要見到穩定的干涉圖樣，還需要兩源相干（coherent：頻率相同，相位差保持不變）。此頁不是完整的脈衝課題。",
      capSame: "同向疊加：合振幅變大",
      capOpp: "反向疊加：合振幅變小或抵消",
      toSim: "進入模擬",
      skip: "跳過",
      titleC: "互動模擬：波陣面與程差",
      viewTop: "俯視",
      view3d: "3D",
      viewBoth: "同時顯示",
      label2d: "俯視波陣面圖",
      label3d: "3D 水面示意",
      aidNote: "視覺輔助，不是核心必學：這是水波槽表面的立體視角。波仍在平面傳播，高度表示合位移。判定請看程差（path difference）與俯視圖，不要用透視後的畫面長度。",
      perspNote: "畫面遠近可因透視看起來不同，實際波長不變；請以讀數及俯視圖為準。不要用畫面長度量程差（path difference）。",
      rotLeft: "左轉",
      rotRight: "右轉",
      rotUp: "仰一點",
      rotDown: "俯一點",
      rotReset: "重設視角",
      labR1: "r₁ = S₁P",
      labR2: "r₂ = S₂P",
      labDelta: "δ = r₂ − r₁",
      labAbs: "|δ|",
      labLam: "λ",
      ctrlTitle: "控制",
      lamLabel: "波長 λ",
      sepLabel: "兩源距離 a",
      labShowConst: "顯示相長線（等程差雙曲線）",
      labShowDest: "顯示相消線（等程差雙曲線）",
      labPlay: "播放波動",
      labPersp: "使用透視（預設為正交投影）",
      resetSim: "重設模擬",
      kbdC: "鍵盤：方向鍵移動 P（Shift 較細）；L 切換語文；R 重設；1 俯視、2 立體、3 同時顯示。",
      condTitle: "條件整理（兩源同相）",
      condConst: "相長干涉（constructive interference）：|δ| = nλ，n = 0, 1, 2, …",
      condDest: "相消干涉（destructive interference）：|δ| = (n + ½)λ",
      condNote: "這組條件只適用於兩源同相。畫面用容差 0.05 判定（見旁註）；此容差只為課堂顯示，不是考試評分準則。",
      teacherOpt: "教師選項",
      labExt: "開啟延展（不是核心必學）",
      extTitle: "延展——遠場／小角度近似",
      extIntro: "以下不是核心必學。把一條「屏」放在距源約 D 處，並在遠場／小角度近似下，才可把條紋畫成近乎平行直線。這不是核心俯視圖或 3D 示意中的一般形狀，亦不是普遍精確式。",
      extFormula: "條紋間距  Δy = λD / a",
      labGrating: "顯示可選說明 d sinθ = nλ",
      gratingNote: "可選說明（延展，不是核心必學）：在上述近似下，亦可用 d sinθ = nλ（此處 d = a）描述相長位置。不要把此式帶回未標延展的核心畫面。",
      titleF: "結束",
      backSim: "返回模擬",
      notesBtn: "教師備註",
      closeNotes: "關閉",
      notesTitle: "教師備註",
      typeC: "＋ 相長干涉 / constructive interference",
      typeD: "－ 相消干涉 / destructive interference",
      typeB: "介乎兩者之間 / between the two",
      typeInv: "請把 P 放在兩源前方的觀察區",
      nearSrc: "觀察點 P 太接近其中一個源，或尚未放在兩源前方的觀察區。請把 P 拖到源的右側（前方）再讀數。判定仍用平面上的實際距離。",
      fallbackWebgl: "此裝置無法使用 WebGL，已改用較簡的立體畫法。若仍然過慢，會自動回到俯視圖。俯視圖已包含全部核心功能。",
      fallbackSlow: "立體畫面在此裝置過慢，已改回俯視波陣面圖。兩源、程差與類型判定仍可使用。可再按「3D」嘗試。",
      fallbackErr: "立體畫面出現錯誤，已改回俯視波陣面圖。核心功能仍可使用。",
      retry3d: "再試立體",
      legend: "實線圓：波峰（crest）　虛線圓：波谷（trough）　實線＋：相長線　虛線－：相消線　實線：S₁P　長虛線：S₂P　S₁、S₂：相干、同相",
      wavefrontNote: "圖上只繪出部分波陣面，不表示波在該處停止。／Only some wavefronts are drawn; this does not mean the wave stops there.",
      uLine: function (u, env) {
        return "此刻合位移 u = " + fmt(u, 2) + "（只供對照，判定仍看程差）。合振幅約 " + fmt(env, 2) + "（相對單位）。";
      },
      extVals: function (lam, a, D, dy) {
        return "本示意取 D = " + fmt(D, 2) + " cm，λ = " + fmt(lam, 2) + " cm，a = " + fmt(a, 2) + " cm，故 Δy = " + fmt(dy, 2) + " cm。";
      },
      termsPath: "程差（path difference）",
      endBody:
        "<p>本應用是理想化模擬，用來觀察兩個相干源（coherent sources）、波陣面（wavefront）、程差（path difference）以及相長／相消干涉（constructive / destructive interference）。</p>" +
        "<p>3D 只是同一平面模型的水面示意（視覺輔助，不是核心必學），不能代替學校實驗或校本評核，亦不能代學生產生可呈交數據。</p>" +
        "<p>簡化包括：兩源同相、等振幅、單一波長、理想相干、不計阻尼。相消不是「沒有波」或「能量消失」；能量只是重新分佈。</p>" +
        "<p>官方紀錄以現行課程為準；諮詢稿只作備課對照。</p>",
      notesBody:
        "<h3>課程位置</h3>" +
        "<p>現行必修 III 波動，核心：認識干涉、區別相長／相消、以程差確定條件、畫波陣面圖展示干涉。官方文件沒有要求 3D 模型；3D 只是視覺輔助，不可把雙曲面寫成現行核心必學。</p>" +
        "<p>諮詢稿只作備課，不是現行 DSE 規定。《更新物理（中四至中六）課程及評估架構（諮詢稿）》（2026 年 6 月）仍保留程差與相長／相消條件；楊氏及光柵公式仍為延展。教育局通函第 152/2026 號：更新課程擬於 2029/30 學年中四級起推行，適用於 2032 年及其後文憑試。</p>" +
        "<h3>口頭提問示例（不要做成應用內題目）</h3>" +
        "<ul>" +
        "<li>這一點的 |δ|/λ 是多少？為什麼標相長或相消？</li>" +
        "<li>把 P 移到較近 S₂ 的一側，δ 變成負值，類型會不會自動判錯？（不應；要用 |δ|。）</li>" +
        "<li>如果把 P 移到兩源中垂線上，程差是多少？應出現什麼干涉？</li>" +
        "<li>3D 畫面中，某一刻表面較平坦，是否代表相消？（不是；要看程差，也要看振幅而不是某一瞬間的位移。）</li>" +
        "<li>斜看 3D 時，遠處波紋看起來較密，是否代表波長變了？（不是；實際波長不變，要以讀數及俯視圖為準。）</li>" +
        "<li>若兩源不是同相，還能直接用 |δ| = nλ 判斷相長嗎？（不能，條件會改變。）</li>" +
        "</ul>" +
        "<h3>若作實驗前預習</h3>" +
        "<p>本應用不能代替水波槽、楊氏雙縫或校本評核實驗，亦不能代學生出可呈交數據。3D 示意不是真實儀器。本應用不提供實驗步驟或裝置清單。</p>" +
        "<p>真實水波槽：注意水、電源及振動器的安全使用，按校本守則進行。若課堂其後做激光楊氏實驗：須按校本激光安全守則，不可直視光束，亦不可鼓勵自行在家用激光筆仿做。</p>",
      noteItems: [
        "程差（path difference）δ = r₂ − r₁（可正可負）。兩源同相時，用絕對值判斷：|δ| = nλ（n = 0, 1, 2, …）為相長干涉（constructive interference）；|δ| = (n + ½)λ 為相消干涉（destructive interference）。",
        "拖動很難剛好等於 nλ。當 |δ|/λ 與最近整數相差少於 0.05 時標相長；與最近半整數相差少於 0.05 時標相消；否則標「介乎兩者之間」。此容差只為課堂顯示，不是考試評分準則。",
        "干涉類型由程差判定，不要只看某一瞬間的波峰位置。相長也包括谷遇谷；某一瞬間兩列波位移都接近零，不是相消。",
        "兩源須相干（coherent：頻率相同，相位差保持不變），才會見到穩定干涉圖樣。",
        "本模擬預設兩源同相、振幅相同、單一波長。俯視圖是必須保留的波陣面圖（wavefront）。3D 只是視覺輔助（不是現行核心必學）：它是水波槽表面的立體視角，波仍在平面傳播，用高度表示合位移。",
        "程差用平面上的實際距離計算，不要用透視後看起來的畫面長度。實際波長不變；若因透視覺得遠處波紋較密，請以讀數及俯視圖為準。"
      ]
    },
    en: {
      langBtn: "繁體中文",
      langAria: "Switch to Traditional Chinese",
      course: "Senior secondary Physics · Compulsory Part III Waves · Core",
      official: "The official record follows the current curriculum. The consultation draft is for lesson preparation only.",
      extBanner: "Extension — not a core requirement",
      title: "Wave interference: path difference and constructive / destructive interference",
      introA: "Waves from two coherent sources undergo superposition and give constructive interference or destructive interference at different positions. Key terms: 相干 / coherent, 疊加 / superposition, 相長干涉 / constructive interference, 相消干涉 / destructive interference.",
      needMode: "Please choose a mode first, then press Start.",
      modeDemoTitle: "Teacher / presenter demonstration",
      modeDemoDesc: "For projection. Readings are larger, and the superposition reminder can be skipped.",
      modeStudentTitle: "Student exploration",
      modeStudentDesc: "Drag the observation point yourself, read the path difference（程差）and judge the type of interference. No sign-in.",
      start: "Start",
      reset: "Reset",
      end: "End",
      kbdA: "Keyboard: Tab moves focus. After you start, you can switch language, reset, and toggle top view / 3D.",
      titleB: "Superposition reminder",
      introB: "When two short pulses meet, they add if they are in the same sense, and become smaller or cancel if they are opposite. This is superposition（疊加）. A stable interference pattern also needs the sources to be coherent（相干: same frequency, constant phase difference）. This screen is not a full lesson on pulses.",
      capSame: "Same sense: resultant amplitude increases",
      capOpp: "Opposite sense: resultant amplitude decreases or cancels",
      toSim: "Enter the simulation",
      skip: "Skip",
      titleC: "Simulation: wavefronts and path difference",
      viewTop: "Top view",
      view3d: "3D",
      viewBoth: "Show both",
      label2d: "Top-view wavefront diagram",
      label3d: "3D water-surface sketch",
      aidNote: "Visual aid, not a core requirement: this is a 3D view of a ripple-tank surface. Waves still travel in a plane; height shows the resultant displacement. Judge the type from the path difference（程差）and the top view, not from foreshortened lengths on the screen.",
      perspNote: "Perspective can make nearer and farther parts look different, but the true wavelength does not change. Use the readings and the top view. Do not measure path difference（程差）from lengths on the screen.",
      rotLeft: "Turn left",
      rotRight: "Turn right",
      rotUp: "Tilt up",
      rotDown: "Tilt down",
      rotReset: "Reset view",
      labR1: "r₁ = S₁P",
      labR2: "r₂ = S₂P",
      labDelta: "δ = r₂ − r₁",
      labAbs: "|δ|",
      labLam: "λ",
      ctrlTitle: "Controls",
      lamLabel: "Wavelength λ",
      sepLabel: "Source separation a",
      labShowConst: "Show constructive lines (equal-path-difference hyperbolas)",
      labShowDest: "Show destructive lines (equal-path-difference hyperbolas)",
      labPlay: "Animate the waves",
      labPersp: "Use perspective (default is orthographic)",
      resetSim: "Reset simulation",
      kbdC: "Keyboard: arrow keys move P (Shift for a smaller step); L language; R reset; 1 top view, 2 3D, 3 both.",
      condTitle: "Conditions (sources in phase)",
      condConst: "Constructive interference（相長干涉）: |δ| = nλ, n = 0, 1, 2, …",
      condDest: "Destructive interference（相消干涉）: |δ| = (n + ½)λ",
      condNote: "These conditions apply only when the two sources are in phase. The display uses a tolerance of 0.05 (see the notes). This tolerance is for classroom display only, not an exam marking rule.",
      teacherOpt: "Teacher options",
      labExt: "Turn on the extension (not a core requirement)",
      extTitle: "Extension — far-field / small-angle approximation",
      extIntro: "The following is not a core requirement. Only after a screen is placed at about distance D from the sources, and only under the far-field / small-angle approximation, may the fringes be drawn as nearly parallel straight lines. That is not the general shape in the core top view or the 3D sketch, and the formula is not exact in general.",
      extFormula: "Fringe spacing  Δy = λD / a",
      labGrating: "Show optional note d sinθ = nλ",
      gratingNote: "Optional note (extension, not a core requirement): under the same approximation, constructive positions may also be written d sinθ = nλ (here d = a). Do not take this formula back to the unlabelled core view.",
      titleF: "End",
      backSim: "Back to the simulation",
      notesBtn: "Teacher notes",
      closeNotes: "Close",
      notesTitle: "Teacher notes",
      typeC: "+ Constructive interference / 相長干涉",
      typeD: "− Destructive interference / 相消干涉",
      typeB: "Between the two / 介乎兩者之間",
      typeInv: "Please place P in the observation region in front of the two sources",
      nearSrc: "Point P is too close to a source, or is not yet in the observation region in front of the two sources. Drag P to the right (in front) of the sources before taking a reading. The type is still judged from actual distances in the plane.",
      fallbackWebgl: "WebGL is not available on this device, so a simpler 3D drawing is used. If that is still too slow, the app will return to the top view. The top view already includes all core functions.",
      fallbackSlow: "The 3D view was too slow on this device, so the top-view wavefront diagram is shown instead. The two sources, path difference and type judgement are still available. You can try 3D again.",
      fallbackErr: "The 3D view encountered an error, so the top-view wavefront diagram is shown instead. Core functions are still available.",
      retry3d: "Try 3D again",
      legend: "Solid circles: crests（波峰）　Dashed circles: troughs（波谷）　Solid ＋: constructive lines　Dashed −: destructive lines　Solid: S₁P　Long dash: S₂P　S₁, S₂: coherent, in phase",
      wavefrontNote: "Only some wavefronts are drawn; this does not mean the wave stops there.（不表示波在該處停止）",
      uLine: function (u, env) {
        return "Instantaneous resultant displacement u = " + fmt(u, 2) + " (for comparison only; the type is still from path difference). Envelope amplitude ≈ " + fmt(env, 2) + " (relative units).";
      },
      extVals: function (lam, a, D, dy) {
        return "This sketch uses D = " + fmt(D, 2) + " cm, λ = " + fmt(lam, 2) + " cm, a = " + fmt(a, 2) + " cm, so Δy = " + fmt(dy, 2) + " cm.";
      },
      termsPath: "path difference（程差）",
      endBody:
        "<p>This app is an idealised simulation for observing two coherent sources（相干源）, wavefronts（波陣面）, path difference（程差）, and constructive / destructive interference（相長／相消干涉）.</p>" +
        "<p>The 3D view is only a water-surface sketch of the same planar model (a visual aid, not a core requirement). It cannot replace a school experiment or school-based assessment, and it must not be used to generate data that students submit.</p>" +
        "<p>Simplifications include: sources in phase, equal amplitudes, a single wavelength, ideal coherence, and no damping. Destructive interference is not “no wave there” and not “energy disappearing”; energy is only redistributed.</p>" +
        "<p>The official record follows the current curriculum. The consultation draft is for lesson preparation only.</p>",
      notesBody:
        "<h3>Curriculum position</h3>" +
        "<p>Current Compulsory Part III Waves, core: recognise interference, distinguish constructive / destructive interference, use path difference for the conditions, and draw wavefront diagrams. Official documents do not require a 3D model. The 3D view is only a visual aid; do not present hyperboloids as a current core requirement.</p>" +
        "<p>The consultation draft is for lesson preparation only, not a current DSE requirement. The Updating the Physics (S4–S6) Curriculum and Assessment Framework (Consultation Draft) (June 2026) still keeps path difference and the constructive / destructive conditions; Young’s and grating formulae remain extension. EDB Circular Memorandum No. 152/2026: the updated curriculum is planned to start at Secondary 4 in the 2029/30 school year, and to apply to the 2032 DSE and thereafter.</p>" +
        "<h3>Sample oral questions (do not turn these into in-app items)</h3>" +
        "<ul>" +
        "<li>What is |δ|/λ at this point? Why is it labelled constructive or destructive?</li>" +
        "<li>If P is moved to the side nearer S₂, δ becomes negative. Will the type be judged wrongly? (It should not; use |δ|.)</li>" +
        "<li>If P is placed on the perpendicular bisector, what is the path difference, and what interference should appear?</li>" +
        "<li>In the 3D view, if the surface looks flatter at some instant, is that destructive interference? (No; use path difference, and look at amplitude rather than the displacement in one frame.)</li>" +
        "<li>If distant ripples look closer together in a slanted 3D view, has the wavelength changed? (No; the true wavelength is unchanged. Use the readings and the top view.)</li>" +
        "<li>If the sources are not in phase, can you still use |δ| = nλ for constructive interference? (No; the condition changes.)</li>" +
        "</ul>" +
        "<h3>If used as pre-lab preparation</h3>" +
        "<p>This app cannot replace a ripple tank, Young’s slits, or a school-based assessment experiment, and must not generate data for submission. The 3D sketch is not a real instrument. This app does not provide experimental steps or an equipment list.</p>" +
        "<p>Real ripple tanks: take care with water, the power supply and the vibrator, and follow school rules. If the class later does a laser Young’s experiment: follow the school laser safety rules, never look into the beam, and do not encourage copying the experiment at home with a laser pointer.</p>",
      noteItems: [
        "Path difference（程差）δ = r₂ − r₁ (may be positive or negative). When the two sources are in phase, use the absolute value: |δ| = nλ (n = 0, 1, 2, …) gives constructive interference（相長干涉）; |δ| = (n + ½)λ gives destructive interference（相消干涉）.",
        "It is hard to drag exactly to nλ. Label constructive if |δ|/λ is within 0.05 of the nearest integer, destructive if within 0.05 of the nearest half-integer; otherwise “between the two”. This tolerance is for classroom display only, not an exam marking rule.",
        "The type of interference is decided by path difference, not by the crest positions in a single frame. Constructive interference also includes trough meeting trough. A moment when both displacements are near zero is not destructive interference.",
        "The two sources must be coherent（相干: same frequency, constant phase difference）for a stable interference pattern to be seen.",
        "This simulation assumes two sources in phase, equal amplitudes, and a single wavelength. The top view is the required wavefront（波陣面）diagram. The 3D view is only a visual aid (not a current core requirement): it is a 3D view of a ripple-tank surface. Waves still travel in a plane; height shows the resultant displacement.",
        "Path difference is calculated from actual distances in the plane, not from foreshortened lengths on the screen. The true wavelength does not change; if perspective makes distant ripples look closer together, use the readings and the top view."
      ]
    }
  };

  var state = {
    lang: "zh",
    mode: null,
    screen: "A",
    lambda: DEF_LAM,
    a: DEF_A,
    px: DEF_PX,
    py: DEF_PY,
    t: 0,
    playing: true,
    view: "top",
    showConst: true,
    showDest: true,
    ext: false,
    showGrating: false,
    persp: false,
    az: 0.62,
    el: 0.78,
    fallback: null,
    useGL: true,
    glFailed: false,
    canvas3dMode: "gl",
    gridQuality: 1,
    warnNear: false,
    reduceMotion: false
  };

  var glRenderer = null;
  var glRendererError = null;
  var view2d = null;
  var view3d = null;
  var lastTs = 0;
  var slowCount = 0;
  var frameTimes = [];
  var pulseT = 0;
  var drag = null;
  var prefersReduced = false;

  function t() { return STR[state.lang] || STR.zh; }
  function $(id) { return document.getElementById(id); }

  function setTxt(id, value) {
    var el = $(id);
    if (el) el.textContent = value;
  }
  function setHtml(id, value) {
    var el = $(id);
    if (el) el.innerHTML = value;
  }


  function applyI18n() {
    var s = t();
    document.documentElement.lang = state.lang === "en" ? "en" : "zh-HK";
    var langBtn = $("langBtn");
    if (langBtn) {
      langBtn.textContent = s.langBtn;
      langBtn.setAttribute("aria-label", s.langAria);
    }
    setTxt("courseLabel", s.course);
    setTxt("officialNote", s.official);
    setTxt("extBanner", s.extBanner);
    setTxt("titleA", s.title);
    setTxt("introA", s.introA);
    setTxt("needMode", s.needMode);
    setTxt("modeDemoTitle", s.modeDemoTitle);
    setTxt("modeDemoDesc", s.modeDemoDesc);
    setTxt("modeStudentTitle", s.modeStudentTitle);
    setTxt("modeStudentDesc", s.modeStudentDesc);
    setTxt("startBtn", s.start);
    setTxt("resetBtn", s.reset);
    setTxt("endBtn", s.end);
    setTxt("kbdHintA", s.kbdA);
    setTxt("titleB", s.titleB);
    setTxt("introB", s.introB);
    setTxt("capSame", s.capSame);
    setTxt("capOpp", s.capOpp);
    setTxt("toSimBtn", s.toSim);
    setTxt("skipBtn", s.skip);
    setTxt("titleC", s.titleC);
    setTxt("viewTopBtn", s.viewTop);
    setTxt("view3dBtn", s.view3d);
    setTxt("viewBothBtn", s.viewBoth);
    setTxt("label2d", s.label2d);
    setTxt("label3d", s.label3d);
    setTxt("aidNote3d", s.aidNote);
    setTxt("perspNote", s.perspNote);
    setTxt("rotLeft", s.rotLeft);
    setTxt("rotRight", s.rotRight);
    setTxt("rotUp", s.rotUp);
    setTxt("rotDown", s.rotDown);
    setTxt("rotReset", s.rotReset);
    setTxt("labR1", s.labR1);
    setTxt("labR2", s.labR2);
    setTxt("labDelta", s.labDelta);
    setTxt("labAbs", s.labAbs);
    setTxt("labLam", s.labLam);
    setTxt("ctrlTitle", s.ctrlTitle);
    $("lamLabel").childNodes[0].nodeValue = s.lamLabel + " ";
    $("sepLabel").childNodes[0].nodeValue = s.sepLabel + " ";
    setTxt("labShowConst", s.labShowConst);
    setTxt("labShowDest", s.labShowDest);
    setTxt("labPlay", s.labPlay);
    setTxt("labPersp", s.labPersp);
    setTxt("resetSimBtn", s.resetSim);
    setTxt("kbdHintC", s.kbdC);
    setTxt("condTitle", s.condTitle);
    setTxt("condConst", s.condConst);
    setTxt("condDest", s.condDest);
    setTxt("condNote", s.condNote);
    setTxt("teacherOptTitle", s.teacherOpt);
    setTxt("labExt", s.labExt);
    setTxt("extTitle", s.extTitle);
    setTxt("extIntro", s.extIntro);
    setTxt("extFormula", s.extFormula);
    setTxt("labGrating", s.labGrating);
    setTxt("gratingNote", s.gratingNote);
    setTxt("titleF", s.titleF);
    setTxt("backSimBtn", s.backSim);
    setTxt("notesBtn", s.notesBtn);
    setTxt("closeNotesBtn", s.closeNotes);
    setTxt("notesDialogTitle", s.notesTitle);
    setHtml("endBody", s.endBody);
    setHtml("notesDialogBody", s.notesBody);
    setTxt("legend2d", s.legend);
    var notes = $("sideNotes");
    if (notes) {
      notes.innerHTML = "<h3>" + (state.lang === "en" ? "Notes (always visible)" : "旁註（必須閱讀）") + "</h3>" +
        s.noteItems.map(function (item) { return "<p>" + item + "</p>"; }).join("");
    }
    document.title = state.lang === "en"
      ? "Wave interference: path difference and constructive / destructive interference / 波動干涉：程差與相長／相消"
      : "波動干涉：程差與相長／相消 / Wave interference: path difference and constructive / destructive interference";
    updateReadings();
    updateFallbackMsg();
    updateExtVals();
  }

  function showScreen(name) {
    state.screen = name;
    $("screenA").hidden = name !== "A";
    $("screenB").hidden = name !== "B";
    $("screenC").hidden = name !== "C";
    $("screenF").hidden = name !== "F";
    $("resetBtn").hidden = name === "A";
    $("endBtn").hidden = name !== "C";
    $("skipBtn").hidden = !(name === "B" && state.mode === "demo");
    if (name === "C") {
      document.body.classList.toggle("demo-mode", state.mode === "demo");
      layoutCanvases();
    }
  }

  function sources() { return sourcePositions(state.a); }

  function placeP(x, y) {
    x = Math.max(X_MIN + 0.25, Math.min(X_MAX - 0.25, x));
    y = Math.max(Y_MIN + 0.25, Math.min(Y_MAX - 0.25, y));
    var s = sources();
    var warn = false;
    function push(sx, sy) {
      var dx = x - sx, dy = y - sy;
      var r = Math.hypot(dx, dy);
      if (r < MIN_SRC) {
        warn = true;
        if (r < 1e-9) {
          x = sx + MIN_SRC;
        } else {
          x = sx + dx / r * MIN_SRC;
          y = sy + dy / r * MIN_SRC;
        }
      }
    }
    push(s.s1x, s.s1y);
    push(s.s2x, s.s2y);
    if (x < OBSERVE_X) warn = true;
    state.px = x;
    state.py = y;
    state.warnNear = warn;
  }

  function measure() {
    return classifyAtPoint(state.px, state.py, state.a, state.lambda);
  }

  function omegaT() {
    return SPEED * state.t * (2 * Math.PI / state.lambda);
  }

  function crestOffset() {
    var lam = state.lambda;
    var x = (SPEED * state.t) % lam;
    if (x < 0) x += lam;
    return x;
  }

  function updateReadings() {
    var s = t();
    var m = measure();
    var invalid = state.warnNear;
    var badge = $("typeBadge");
    badge.className = "type-badge";
    if (invalid) {
      badge.classList.add("invalid");
      badge.textContent = s.typeInv;
    } else if (m.type === "constructive") {
      badge.classList.add("constructive");
      badge.textContent = s.typeC;
    } else if (m.type === "destructive") {
      badge.classList.add("destructive");
      badge.textContent = s.typeD;
    } else {
      badge.classList.add("between");
      badge.textContent = s.typeB;
    }
    setTxt("valR1", fmt(m.r1, 2) + " cm");
    setTxt("valR2", fmt(m.r2, 2) + " cm");
    setTxt("valDelta", (m.delta >= 0 ? "+" : "") + fmt(m.delta, 2) + " cm");
    setTxt("valAbs", fmt(m.absDelta, 2) + " cm");
    setTxt("valLam", fmt(state.lambda, 2) + " cm");
    $("ratioLine").textContent = "|δ|/λ = " + (invalid ? "—" : m.displayRatio);
    var k = 2 * Math.PI / state.lambda;
    var u = instantDisplacement(m.r1, m.r2, k, omegaT(), AMP);
    var env = envelopeAmplitude(m.delta, state.lambda, AMP);
    $("uLine").textContent = s.uLine(u, env);
    var alert = $("nearSrcAlert");
    alert.hidden = !invalid;
    alert.textContent = s.nearSrc;
    $("lamVal").textContent = fmt(state.lambda, 2) + " cm";
    $("sepVal").textContent = fmt(state.a, 2) + " cm";
    updateExtVals();
  }

  function updateExtVals() {
    var D = 24;
    var dy = state.lambda * D / state.a;
    $("extVals").textContent = t().extVals(state.lambda, state.a, D, dy);
  }

  function updateFallbackMsg() {
    var box = $("webglFail");
    var s = t();
    if (state.fallback === "slow") {
      box.hidden = false;
      box.textContent = s.fallbackSlow;
    } else if (state.fallback === "error") {
      box.hidden = false;
      box.textContent = s.fallbackErr;
    } else if (state.glFailed && (state.view === "t3d" || state.view === "both") && state.canvas3dMode === "canvas") {
      box.hidden = false;
      box.textContent = s.fallbackWebgl;
    } else {
      box.hidden = true;
    }
  }

  function applyViewMode() {
    var want3d = state.view === "t3d" || state.view === "both";
    var can3d = state.fallback !== "slow" && state.fallback !== "error";
    if (want3d && !can3d) {
      state.view = "top";
      want3d = false;
    }
    $("viewTopBtn").setAttribute("aria-pressed", state.view === "top" ? "true" : "false");
    $("view3dBtn").setAttribute("aria-pressed", state.view === "t3d" ? "true" : "false");
    $("viewBothBtn").setAttribute("aria-pressed", state.view === "both" ? "true" : "false");
    $("wrap2d").hidden = state.view === "t3d";
    $("wrap3d").hidden = !(want3d);
    $("stages").classList.toggle("both", state.view === "both");
    $("perspNote").hidden = !(want3d && state.persp);
    layoutCanvases();
    updateFallbackMsg();
  }

  /* ---------- 2D mapping ---------- */
  function makeMap(cssW, cssH, pad) {
    pad = pad == null ? 36 : pad;
    var worldW = X_MAX - X_MIN, worldH = Y_MAX - Y_MIN;
    var scale = Math.min((cssW - 2 * pad) / worldW, (cssH - 2 * pad) / worldH);
    var ox = (cssW - worldW * scale) / 2;
    var oy = (cssH - worldH * scale) / 2;
    return {
      scale: scale,
      toX: function (x) { return ox + (x - X_MIN) * scale; },
      toY: function (y) { return oy + (Y_MAX - y) * scale; },
      fromX: function (cx) { return X_MIN + (cx - ox) / scale; },
      fromY: function (cy) { return Y_MAX - (cy - oy) / scale; },
      cssW: cssW,
      cssH: cssH
    };
  }

  function hyperbolaBranches(c, a) {
    if (c < 1e-9) {
      var mid = [];
      for (var x = X_MIN; x <= X_MAX + 1e-9; x += 0.4) mid.push({ x: x, y: 0 });
      return { mid: mid, upper: [], lower: [] };
    }
    if (c >= a - 1e-6) return null;
    var A = c / 2, C = a / 2, B2 = C * C - A * A;
    if (B2 <= 0) return null;
    var B = Math.sqrt(B2);
    var upper = [], lower = [];
    var n = 80;
    for (var i = 0; i <= n; i++) {
      var xx = X_MIN + (X_MAX - X_MIN) * i / n;
      var yy = A * Math.sqrt(1 + (xx * xx) / (B * B));
      if (yy > Y_MAX + 1) continue;
      upper.push({ x: xx, y: yy });
      lower.push({ x: xx, y: -yy });
    }
    return { mid: [], upper: upper, lower: lower };
  }

  function drawCurve(ctx, map, pts, stroke, dash, width) {
    if (!pts || pts.length < 2) return;
    ctx.save();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width || 2.4;
    ctx.setLineDash(dash || []);
    ctx.beginPath();
    ctx.moveTo(map.toX(pts[0].x), map.toY(pts[0].y));
    for (var i = 1; i < pts.length; i++) ctx.lineTo(map.toX(pts[i].x), map.toY(pts[i].y));
    ctx.stroke();
    ctx.restore();
  }

  function drawHyperbolas(ctx, map, in3dProject) {
    var a = state.a, lam = state.lambda;
    var nMax = Math.floor((a - 1e-6) / lam);
    var mark = function (pts, symbol) {
      if (!pts || pts.length < 4) return;
      var idx = Math.min(pts.length - 2, Math.floor(pts.length * 0.78));
      var pt = pts[idx];
      var x, y;
      if (in3dProject && view3d) {
        var pr = projectPoint(pt.x, pt.y, 0, view3d);
        x = pr.x; y = pr.y;
      } else if (map) {
        x = map.toX(pt.x); y = map.toY(pt.y);
      } else return;
      ctx.save();
      ctx.font = "bold 15px " + fontStack();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineWidth = 3;
      ctx.strokeStyle = "rgba(10,14,20,0.92)";
      ctx.strokeText(symbol, x, y);
      ctx.fillStyle = "#e8edf2";
      ctx.fillText(symbol, x, y);
      ctx.restore();
    };
    var drawSet = function (c, color, dash, w, symbol) {
      var br = hyperbolaBranches(c, a);
      if (!br) return;
      if (in3dProject) {
        drawCurve3d(ctx, br.mid, color, dash, w);
        drawCurve3d(ctx, br.upper, color, dash, w);
        drawCurve3d(ctx, br.lower, color, dash, w);
      } else {
        drawCurve(ctx, map, br.mid, color, dash, w);
        drawCurve(ctx, map, br.upper, color, dash, w);
        drawCurve(ctx, map, br.lower, color, dash, w);
      }
      if (symbol) {
        if (br.mid.length) mark(br.mid, symbol);
        if (br.upper.length) mark(br.upper, symbol);
        if (br.lower.length) mark(br.lower, symbol);
      }
    };
    if (state.showConst) {
      for (var n = 0; n <= nMax; n++) drawSet(n * lam, "#e8edf2", [], 2.35, "＋");
    }
    if (state.showDest) {
      for (var m = 0; m <= nMax + 2; m++) {
        var c = (m + 0.5) * lam;
        if (c >= a - 1e-6) break;
        drawSet(c, "#e8edf2", [9, 5], 2.25, "－");
      }
    }
  }

  function drawIntensity(ctx, map) {
    var w = 160, h = 120;
    var off = document.createElement("canvas");
    off.width = w;
    off.height = h;
    var octx = off.getContext("2d");
    var img = octx.createImageData(w, h);
    var data = img.data;
    var lam = state.lambda;
    for (var j = 0; j < h; j++) {
      var y = map.fromY(map.cssH * (j + 0.5) / h);
      for (var i = 0; i < w; i++) {
        var x = map.fromX(map.cssW * (i + 0.5) / w);
        var s = sources();
        var d = planarDistances(x, y, s.s1x, s.s1y, s.s2x, s.s2y);
        var I = Math.cos(Math.PI * d.delta / lam);
        I = I * I;
        var p = (j * w + i) * 4;
        /* Visual-only: keep the field dark; constructive regions are slightly lifted, never a pale wash. Paper is #10151c. */
        data[p] = 16 + I * 10;
        data[p + 1] = 21 + I * 10;
        data[p + 2] = 28 + I * 8;
        data[p + 3] = 255;
      }
    }
    octx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(off, 0, 0, map.cssW, map.cssH);
  }

  function drawWavefronts(ctx, map) {
    var s = sources();
    var lam = state.lambda;
    var off = crestOffset();
    var r1 = Math.hypot(state.px - s.s1x, state.py - s.s1y);
    var r2 = Math.hypot(state.px - s.s2x, state.py - s.s2y);
    var need = Math.max(r1, r2);
    /* Visual only: reach at least P plus a small margin. No hard 10-ring / 21 cm cap.
       Radii stay on crestOffset() / +λ/2 / step λ (not skipped or shifted). */
    var margin = Math.max(1.0, 0.75 * lam);
    var rMax = need + margin;
    var nEst = rMax / Math.max(lam, 1e-6);
    function rings(sx, sy, start, dash, isCrest) {
      var dP = Math.hypot(state.px - sx, state.py - sy);
      ctx.save();
      ctx.setLineDash(dash || []);
      var lastR = 0;
      for (var r = start; r <= rMax + 1e-9; r += lam) {
        if (r < 0.12) continue;
        lastR = r;
        var nearSrc = r <= Math.max(3 * lam, 4);
        var nearP = Math.abs(r - dP) <= Math.max(2 * lam, 2.5);
        var fade = 1;
        if (!nearSrc && !nearP) {
          if (nEst > 20) fade = 0.40;
          else if (nEst > 12) fade = 0.50;
        }
        ctx.globalAlpha = fade;
        var cx = map.toX(sx), cy = map.toY(sy), rr = r * map.scale;
        ctx.strokeStyle = "rgba(10, 14, 20, 0.92)";
        ctx.lineWidth = isCrest ? 3.6 : 3.2;
        ctx.beginPath();
        ctx.arc(cx, cy, rr, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = "rgba(232, 237, 242, 0.96)";
        ctx.lineWidth = isCrest ? 2.2 : 1.9;
        ctx.beginPath();
        ctx.arc(cx, cy, rr, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
      return lastR;
    }
    var last = 0;
    last = Math.max(last, rings(s.s1x, s.s1y, off, [], true));
    last = Math.max(last, rings(s.s2x, s.s2y, off, [], true));
    last = Math.max(last, rings(s.s1x, s.s1y, off + lam / 2, [5, 4], false));
    last = Math.max(last, rings(s.s2x, s.s2y, off + lam / 2, [5, 4], false));
    return { rMax: rMax, r1: r1, r2: r2, lastR: last, need: need };
  }

  function strokeHaloText(ctx, text, x, y) {
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(10,14,20,0.92)";
    ctx.strokeText(text, x, y);
    ctx.fillStyle = "#e8edf2";
    ctx.fillText(text, x, y);
  }

  function labelMidPath(ctx, x1, y1, x2, y2, text) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    ctx.font = "bold 13px " + fontStack();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    var tw = ctx.measureText(text).width;
    ctx.fillStyle = "rgba(10,14,20,0.92)";
    ctx.fillRect(mx - tw / 2 - 3, my - 9, tw + 6, 18);
    ctx.fillStyle = "#e8edf2";
    ctx.fillText(text, mx, my);
  }

  function drawSourcesAndP(ctx, map) {
    var s = sources();
    var sTxt = state.lang === "en" ? "coherent, in phase" : "相干、同相";
    function source(x, y, label) {
      var cx = map.toX(x), cy = map.toY(y);
      ctx.beginPath();
      ctx.fillStyle = "#e8edf2";
      ctx.strokeStyle = "#0a0e14";
      ctx.lineWidth = 2;
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.font = "bold 16px " + fontStack();
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      strokeHaloText(ctx, label, cx, cy - 12);
    }
    source(s.s1x, s.s1y, "S₁");
    source(s.s2x, s.s2y, "S₂");
    ctx.font = "bold 12px " + fontStack();
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    var tagX = map.toX(s.s1x) + 14;
    var tagY = map.toY((s.s1y + s.s2y) / 2);
    var tw = ctx.measureText(sTxt).width;
    ctx.fillStyle = "rgba(10,14,20,0.9)";
    ctx.fillRect(tagX - 4, tagY - 9, tw + 8, 18);
    ctx.fillStyle = "#e8edf2";
    ctx.fillText(sTxt, tagX, tagY);

    var p = { x: map.toX(state.px), y: map.toY(state.py) };
    var s1x = map.toX(s.s1x), s1y = map.toY(s.s1y);
    var s2x = map.toX(s.s2x), s2y = map.toY(s.s2y);
    ctx.save();
    ctx.strokeStyle = "#e8edf2";
    ctx.lineWidth = 2.4;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(s1x, s1y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    ctx.lineWidth = 2.3;
    ctx.setLineDash([10, 5]);
    ctx.beginPath();
    ctx.moveTo(s2x, s2y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    labelMidPath(ctx, s1x, s1y, p.x, p.y, "S₁P");
    labelMidPath(ctx, s2x, s2y, p.x, p.y, "S₂P");

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.fillStyle = "#e8edf2";
    ctx.strokeStyle = "#0a0e14";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(9, 8);
    ctx.lineTo(-9, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.font = "bold 18px " + fontStack();
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    strokeHaloText(ctx, "P", p.x + 10, p.y - 6);
  }

  function fontStack() {
    return '"Noto Sans CJK HK","Noto Sans CJK TC","Noto Sans CJK SC","PingFang TC","Microsoft JhengHei","Segoe UI",sans-serif';
  }

  function drawTopView(canvas) {
    var cssW = parseFloat(canvas.style.width) || canvas.clientWidth || 600;
    var cssH = parseFloat(canvas.style.height) || 420;
    var ctx = canvas.getContext("2d");
    var dpr = canvas.width / cssW;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);
    var map = makeMap(cssW, cssH);
    view2d = map;
    ctx.fillStyle = "#10151c";
    ctx.fillRect(0, 0, cssW, cssH);
    ctx.save();
    ctx.beginPath();
    ctx.rect(map.toX(X_MIN), map.toY(Y_MAX), (X_MAX - X_MIN) * map.scale, (Y_MAX - Y_MIN) * map.scale);
    ctx.clip();
    drawIntensity(ctx, map);
    var wf = drawWavefronts(ctx, map);
    drawHyperbolas(ctx, map, false);
    ctx.restore();
    if (wf) {
      canvas.setAttribute("data-wavefront-rmax", String(wf.rMax));
      canvas.setAttribute("data-wavefront-lastr", String(wf.lastR));
      canvas.setAttribute("data-r1", String(wf.r1));
      canvas.setAttribute("data-r2", String(wf.r2));
      canvas.setAttribute("data-wavefront-need", String(wf.need));
    }
    ctx.strokeStyle = "#8a93a0";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(map.toX(X_MIN), map.toY(Y_MAX), (X_MAX - X_MIN) * map.scale, (Y_MAX - Y_MIN) * map.scale);
    drawSourcesAndP(ctx, map);
    drawWavefrontCaption(ctx, map);
  }

  function drawWavefrontCaption(ctx, map) {
    var text = t().wavefrontNote;
    var maxW = Math.max(120, map.cssW - 16);
    ctx.save();
    ctx.font = "11px " + fontStack();
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    var chunks = text.split("／");
    var lines = [];
    for (var c = 0; c < chunks.length; c++) {
      var part = chunks[c];
      if (ctx.measureText(part).width <= maxW || part.indexOf(" ") < 0) {
        lines.push(part);
        continue;
      }
      var words = part.split(" ");
      var cur = "";
      for (var i = 0; i < words.length; i++) {
        var trial = cur ? cur + " " + words[i] : words[i];
        if (cur && ctx.measureText(trial).width > maxW) {
          lines.push(cur);
          cur = words[i];
        } else cur = trial;
      }
      if (cur) lines.push(cur);
    }
    var frameBottom = map.toY(Y_MIN);
    var y = frameBottom + 6;
    if (y + lines.length * 14 > map.cssH - 2) y = Math.max(4, map.cssH - lines.length * 14 - 4);
    ctx.fillStyle = "rgba(10, 14, 20, 0.88)";
    var tw = 0;
    for (i = 0; i < lines.length; i++) tw = Math.max(tw, ctx.measureText(lines[i]).width);
    ctx.fillRect((map.cssW - tw) / 2 - 6, y - 2, tw + 12, lines.length * 14 + 4);
    ctx.fillStyle = "#e8edf2";
    for (i = 0; i < lines.length; i++) ctx.fillText(lines[i], map.cssW / 2, y + i * 14);
    ctx.restore();
  }


  /* ---------- 3D camera / projection (planar distances never use these screen lengths) ---------- */
  function camParams(cssW, cssH) {
    var midX = (X_MIN + X_MAX) / 2;
    var midY = 0;
    var cam = {
      midX: midX,
      midY: midY,
      hScale: 1.55,
      az: state.az,
      el: state.el,
      cosA: Math.cos(state.az),
      sinA: Math.sin(state.az),
      cosB: Math.cos(state.el),
      sinB: Math.sin(state.el),
      scale: 1,
      ox: 0,
      oy: 0,
      persp: state.persp,
      focal: 46,
      depth0: 18,
      cssW: cssW,
      cssH: cssH
    };
    var xs = [], ys = [];
    var corners = [
      [X_MIN, Y_MIN, 0], [X_MAX, Y_MIN, 0], [X_MIN, Y_MAX, 0], [X_MAX, Y_MAX, 0],
      [X_MIN, Y_MIN, 1.6], [X_MAX, Y_MIN, 1.6], [X_MIN, Y_MAX, 1.6], [X_MAX, Y_MAX, 1.6],
      [X_MIN, Y_MIN, -1.6], [X_MAX, Y_MIN, -1.6], [X_MIN, Y_MAX, -1.6], [X_MAX, Y_MAX, -1.6]
    ];
    for (var i = 0; i < corners.length; i++) {
      var p = projectPoint(corners[i][0], corners[i][1], corners[i][2], cam);
      xs.push(p.x);
      ys.push(p.y);
    }
    var minX = Math.min.apply(null, xs), maxX = Math.max.apply(null, xs);
    var minY = Math.min.apply(null, ys), maxY = Math.max.apply(null, ys);
    var pad = 48;
    var bw = Math.max(0.001, maxX - minX), bh = Math.max(0.001, maxY - minY);
    var scale = Math.min((cssW - 2 * pad) / bw, (cssH - 2 * pad) / bh);
    cam.scale = scale;
    cam.ox = cssW / 2 - (minX + maxX) / 2 * scale;
    cam.oy = cssH / 2 - (minY + maxY) / 2 * scale;
    return cam;
  }

  function projectPoint(x, y, z, cam) {
    var cx = x - cam.midX;
    var cy = y - cam.midY;
    var cz = z * cam.hScale;
    var x1 = cx * cam.cosA - cy * cam.sinA;
    var y1 = cx * cam.sinA + cy * cam.cosA;
    var z1 = cz;
    var y2 = z1 * cam.cosB - y1 * cam.sinB;
    var depth = y1 * cam.cosB + z1 * cam.sinB;
    var x2 = x1;
    if (cam.persp) {
      var f = cam.focal / (cam.focal + cam.depth0 - depth);
      if (f < 0.15) f = 0.15;
      if (f > 4) f = 4;
      x2 *= f;
      y2 *= f;
    }
    return { x: cam.ox + x2 * cam.scale, y: cam.oy - y2 * cam.scale, depth: depth };
  }

  function unprojectPlane(sx, sy, cam) {
    if (cam.persp) return null;
    var x2 = (sx - cam.ox) / cam.scale;
    var y2 = (cam.oy - sy) / cam.scale;
    var sinB = cam.sinB;
    if (Math.abs(sinB) < 0.12) return null;
    var y1 = -y2 / sinB;
    var x1 = x2;
    var cx = x1 * cam.cosA + y1 * cam.sinA;
    var cy = -x1 * cam.sinA + y1 * cam.cosA;
    return { x: cx + cam.midX, y: cy + cam.midY };
  }

  function heightAt(x, y) {
    var s = sources();
    var k = 2 * Math.PI / state.lambda;
    var r1 = Math.hypot(x - s.s1x, y - s.s1y);
    var r2 = Math.hypot(x - s.s2x, y - s.s2y);
    return instantDisplacement(r1, r2, k, omegaT(), AMP);
  }

  function compileShader(gl, type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function initGL(canvas) {
    var gl = null;
    try {
      gl = canvas.getContext("webgl", { antialias: true, alpha: false, premultipliedAlpha: false, depth: true }) ||
           canvas.getContext("experimental-webgl", { antialias: true, alpha: false, premultipliedAlpha: false, depth: true });
    } catch (e) {
      return null;
    }
    if (!gl) return null;
    var vsSrc = [
      "precision mediump float;",
      "attribute vec2 a_xy;",
      "uniform vec2 u_s1;",
      "uniform vec2 u_s2;",
      "uniform float u_k;",
      "uniform float u_wt;",
      "uniform float u_amp;",
      "uniform float u_hScale;",
      "uniform vec2 u_mid;",
      "uniform float u_cosA, u_sinA, u_cosB, u_sinB;",
      "uniform float u_scale, u_ox, u_oy;",
      "uniform float u_persp, u_focal, u_depth0;",
      "uniform vec2 u_resolution;",
      "varying float v_u;",
      "varying vec3 v_view;",
      "void main() {",
      "  float r1 = distance(a_xy, u_s1);",
      "  float r2 = distance(a_xy, u_s2);",
      "  float u = u_amp * (cos(u_k * r1 - u_wt) + cos(u_k * r2 - u_wt));",
      "  float cx = a_xy.x - u_mid.x;",
      "  float cy = a_xy.y - u_mid.y;",
      "  float cz = u * u_hScale;",
      "  float x1 = cx * u_cosA - cy * u_sinA;",
      "  float y1 = cx * u_sinA + cy * u_cosA;",
      "  float z1 = cz;",
      "  float y2 = z1 * u_cosB - y1 * u_sinB;",
      "  float depth = y1 * u_cosB + z1 * u_sinB;",
      "  float x2 = x1;",
      "  if (u_persp > 0.5) {",
      "    float f = u_focal / (u_focal + u_depth0 - depth);",
      "    f = clamp(f, 0.15, 4.0);",
      "    x2 *= f; y2 *= f;",
      "  }",
      "  v_u = u;",
      "  v_view = vec3(x2, y2, depth);",
      "  float sx = u_ox + x2 * u_scale;",
      "  float sy = u_oy - y2 * u_scale;",
      "  vec2 clip = vec2((sx / u_resolution.x) * 2.0 - 1.0, 1.0 - (sy / u_resolution.y) * 2.0);",
      "  float zclip = 0.15 + 0.7 * (0.5 - depth / 80.0);",
      "  gl_Position = vec4(clip, zclip, 1.0);",
      "}"
    ].join("\n");
    var fsLit = [
      "#extension GL_OES_standard_derivatives : enable",
      "precision mediump float;",
      "varying float v_u;",
      "varying vec3 v_view;",
      "uniform float u_amp;",
      "void main() {",
      "  float t = 0.5 + 0.5 * v_u / max(2.0 * u_amp, 0.0001);",
      "  vec3 lowc = vec3(0.22, 0.23, 0.24);",
      "  vec3 midc = vec3(0.52, 0.54, 0.56);",
      "  vec3 highc = vec3(0.86, 0.88, 0.90);",
      "  vec3 col = mix(lowc, midc, clamp(t * 1.15, 0.0, 1.0));",
      "  col = mix(col, highc, smoothstep(0.55, 1.0, t));",
      "  vec3 dx = dFdx(v_view);",
      "  vec3 dy = dFdy(v_view);",
      "  vec3 n = normalize(cross(dx, dy));",
      "  float light = 0.40 + 0.60 * max(dot(n, normalize(vec3(-0.4, 0.25, 0.88))), 0.0);",
      "  gl_FragColor = vec4(col * light, 1.0);",
      "}"
    ].join("\n");
    var fsPlain = [
      "precision mediump float;",
      "varying float v_u;",
      "uniform float u_amp;",
      "void main() {",
      "  float t = 0.5 + 0.5 * v_u / max(2.0 * u_amp, 0.0001);",
      "  vec3 lowc = vec3(0.22, 0.23, 0.24);",
      "  vec3 midc = vec3(0.52, 0.54, 0.56);",
      "  vec3 highc = vec3(0.86, 0.88, 0.90);",
      "  vec3 col = mix(lowc, midc, clamp(t * 1.15, 0.0, 1.0));",
      "  col = mix(col, highc, smoothstep(0.55, 1.0, t));",
      "  gl_FragColor = vec4(col, 1.0);",
      "}"
    ].join("\n");
    var vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
    if (!vs) {
      glRendererError = "vertex shader";
      return null;
    }
    var ext = gl.getExtension("OES_standard_derivatives");
    var fs = compileShader(gl, gl.FRAGMENT_SHADER, ext ? fsLit : fsPlain);
    if (!fs) {
      fs = compileShader(gl, gl.FRAGMENT_SHADER, fsPlain);
    }
    if (!fs) {
      glRendererError = "fragment shader";
      return null;
    }
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    var loc = {};
    loc.a_xy = gl.getAttribLocation(prog, "a_xy");
    ["u_s1","u_s2","u_k","u_wt","u_amp","u_hScale","u_mid","u_cosA","u_sinA","u_cosB","u_sinB","u_scale","u_ox","u_oy","u_persp","u_focal","u_depth0","u_resolution"].forEach(function (name) {
      loc[name] = gl.getUniformLocation(prog, name);
    });
    function buildGrid(nx, ny) {
      var verts = new Float32Array((nx + 1) * (ny + 1) * 2);
      var i = 0;
      for (var iy = 0; iy <= ny; iy++) {
        var y = Y_MIN + (Y_MAX - Y_MIN) * iy / ny;
        for (var ix = 0; ix <= nx; ix++) {
          var x = X_MIN + (X_MAX - X_MIN) * ix / nx;
          verts[i++] = x;
          verts[i++] = y;
        }
      }
      var idx = new Uint16Array(nx * ny * 6);
      var k = 0;
      for (iy = 0; iy < ny; iy++) {
        for (var ix2 = 0; ix2 < nx; ix2++) {
          var a = iy * (nx + 1) + ix2;
          var b = a + 1;
          var c = a + (nx + 1);
          var d = c + 1;
          idx[k++] = a; idx[k++] = c; idx[k++] = b;
          idx[k++] = b; idx[k++] = c; idx[k++] = d;
        }
      }
      return { verts: verts, idx: idx, nx: nx, ny: ny };
    }
    var buf = gl.createBuffer();
    var ibo = gl.createBuffer();
    var lost = false;
    canvas.addEventListener("webglcontextlost", function (ev) {
      ev.preventDefault();
      lost = true;
    }, false);
    canvas.addEventListener("webglcontextrestored", function () {
      lost = true;
    }, false);
    return {
      gl: gl,
      prog: prog,
      loc: loc,
      buf: buf,
      ibo: ibo,
      grid: null,
      lost: function () { return lost; },
      markLost: function () { lost = true; },
      setGrid: function (nx, ny) {
        this.grid = buildGrid(nx, ny);
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, this.grid.verts, gl.STATIC_DRAW);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, this.grid.idx, gl.STATIC_DRAW);
      }
    };
  }

  function renderGL(renderer, cam) {
    var gl = renderer.gl;
    if (renderer.lost()) return false;
    var cssW = cam.cssW, cssH = cam.cssH;
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.clearColor(0.063, 0.082, 0.102, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.useProgram(renderer.prog);
    var s = sources();
    var loc = renderer.loc;
    gl.uniform2f(loc.u_s1, s.s1x, s.s1y);
    gl.uniform2f(loc.u_s2, s.s2x, s.s2y);
    gl.uniform1f(loc.u_k, 2 * Math.PI / state.lambda);
    gl.uniform1f(loc.u_wt, omegaT());
    gl.uniform1f(loc.u_amp, AMP);
    gl.uniform1f(loc.u_hScale, cam.hScale);
    gl.uniform2f(loc.u_mid, cam.midX, cam.midY);
    gl.uniform1f(loc.u_cosA, cam.cosA);
    gl.uniform1f(loc.u_sinA, cam.sinA);
    gl.uniform1f(loc.u_cosB, cam.cosB);
    gl.uniform1f(loc.u_sinB, cam.sinB);
    gl.uniform1f(loc.u_scale, cam.scale);
    gl.uniform1f(loc.u_ox, cam.ox);
    gl.uniform1f(loc.u_oy, cam.oy);
    gl.uniform1f(loc.u_persp, cam.persp ? 1 : 0);
    gl.uniform1f(loc.u_focal, cam.focal);
    gl.uniform1f(loc.u_depth0, cam.depth0);
    gl.uniform2f(loc.u_resolution, cssW, cssH);
    gl.bindBuffer(gl.ARRAY_BUFFER, renderer.buf);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, renderer.ibo);
    gl.enableVertexAttribArray(loc.a_xy);
    gl.vertexAttribPointer(loc.a_xy, 2, gl.FLOAT, false, 0, 0);
    try {
      gl.drawElements(gl.TRIANGLES, renderer.grid.idx.length, gl.UNSIGNED_SHORT, 0);
    } catch (e) {
      return false;
    }
    return true;
  }

  function render3DCanvas(ctx, cam, nx, ny) {
    var cssW = cam.cssW, cssH = cam.cssH;
    ctx.setTransform((ctx.canvas.width / cssW), 0, 0, (ctx.canvas.height / cssH), 0, 0);
    ctx.fillStyle = "#10151c";
    ctx.fillRect(0, 0, cssW, cssH);
    var grid = [];
    var ix, iy, x, y, h, p;
    for (iy = 0; iy <= ny; iy++) {
      var row = [];
      y = Y_MIN + (Y_MAX - Y_MIN) * iy / ny;
      for (ix = 0; ix <= nx; ix++) {
        x = X_MIN + (X_MAX - X_MIN) * ix / nx;
        h = heightAt(x, y);
        p = projectPoint(x, y, h, cam);
        row.push({ p: p, h: h, x: x, y: y });
      }
      grid.push(row);
    }
    var quads = [];
    for (iy = 0; iy < ny; iy++) {
      for (ix = 0; ix < nx; ix++) {
        var a = grid[iy][ix], b = grid[iy][ix + 1], c = grid[iy + 1][ix], d = grid[iy + 1][ix + 1];
        var depth = (a.p.depth + b.p.depth + c.p.depth + d.p.depth) / 4;
        quads.push({ a: a, b: b, c: c, d: d, depth: depth });
      }
    }
    quads.sort(function (q, r) { return q.depth - r.depth; });
    for (var i = 0; i < quads.length; i++) {
      var q = quads[i];
      var hMid = (q.a.h + q.b.h + q.c.h + q.d.h) / 4;
      var tcol = 0.5 + 0.5 * hMid / 2;
      var dx1 = q.b.p.x - q.a.p.x, dy1 = q.b.p.y - q.a.p.y;
      var dx2 = q.c.p.x - q.a.p.x, dy2 = q.c.p.y - q.a.p.y;
      var cross = dx1 * dy2 - dy1 * dx2;
      var light = 0.72 + 0.28 * Math.max(0, Math.min(1, 0.5 + cross / 800));
      var g = Math.round((55 + tcol * 170) * light);
      ctx.fillStyle = "rgb(" + g + "," + g + "," + g + ")";
      ctx.beginPath();
      ctx.moveTo(q.a.p.x, q.a.p.y);
      ctx.lineTo(q.b.p.x, q.b.p.y);
      ctx.lineTo(q.d.p.x, q.d.p.y);
      ctx.lineTo(q.c.p.x, q.c.p.y);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(210,218,226,0.16)";
      ctx.lineWidth = 0.4;
      ctx.stroke();
    }
  }

  function drawCurve3d(ctx, pts, color, dash, width) {
    if (!pts || pts.length < 2) return;
    var cam = view3d;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width || 2.3;
    ctx.setLineDash(dash || []);
    ctx.beginPath();
    for (var i = 0; i < pts.length; i++) {
      var p = projectPoint(pts[i].x, pts[i].y, 0, cam);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    ctx.restore();
  }

  function draw3DWire(ctx, cam) {
    var nx = 24, ny = 16;
    ctx.save();
    ctx.strokeStyle = "rgba(214,222,230,0.32)";
    ctx.lineWidth = 0.7;
    ctx.setLineDash([]);
    var ix, iy, x, y, pr;
    for (iy = 0; iy <= ny; iy += 2) {
      y = Y_MIN + (Y_MAX - Y_MIN) * iy / ny;
      ctx.beginPath();
      for (ix = 0; ix <= nx; ix++) {
        x = X_MIN + (X_MAX - X_MIN) * ix / nx;
        pr = projectPoint(x, y, heightAt(x, y), cam);
        if (ix === 0) ctx.moveTo(pr.x, pr.y);
        else ctx.lineTo(pr.x, pr.y);
      }
      ctx.stroke();
    }
    for (ix = 0; ix <= nx; ix += 2) {
      x = X_MIN + (X_MAX - X_MIN) * ix / nx;
      ctx.beginPath();
      for (iy = 0; iy <= ny; iy++) {
        y = Y_MIN + (Y_MAX - Y_MIN) * iy / ny;
        pr = projectPoint(x, y, heightAt(x, y), cam);
        if (iy === 0) ctx.moveTo(pr.x, pr.y);
        else ctx.lineTo(pr.x, pr.y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function draw3DOverlay(canvas, cam) {
    var cssW = cam.cssW, cssH = cam.cssH;
    var ctx = canvas.getContext("2d");
    var dpr = canvas.width / cssW;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);
    view3d = cam;
    var s = sources();
    draw3DWire(ctx, cam);
    drawHyperbolas(ctx, null, true);
    function pin(x, y, label, zHead, square) {
      var base = projectPoint(x, y, 0, cam);
      var head = projectPoint(x, y, zHead, cam);
      ctx.strokeStyle = "#e8edf2";
      ctx.lineWidth = 2.2;
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(base.x, base.y);
      ctx.lineTo(head.x, head.y);
      ctx.stroke();
      ctx.fillStyle = "#e8edf2";
      ctx.strokeStyle = "#0a0e14";
      ctx.lineWidth = 2;
      if (square) {
        ctx.beginPath();
        ctx.moveTo(head.x, head.y - 8);
        ctx.lineTo(head.x + 8, head.y + 6);
        ctx.lineTo(head.x - 8, head.y + 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(head.x, head.y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.font = "bold 16px " + fontStack();
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      strokeHaloText(ctx, label, head.x, head.y - 10);
      return head;
    }
    var pS1 = projectPoint(s.s1x, s.s1y, 0, cam);
    var pS2 = projectPoint(s.s2x, s.s2y, 0, cam);
    var pP0 = projectPoint(state.px, state.py, 0, cam);
    ctx.strokeStyle = "#e8edf2";
    ctx.lineWidth = 2.2;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(pS1.x, pS1.y);
    ctx.lineTo(pP0.x, pP0.y);
    ctx.stroke();
    ctx.setLineDash([10, 5]);
    ctx.beginPath();
    ctx.moveTo(pS2.x, pS2.y);
    ctx.lineTo(pP0.x, pP0.y);
    ctx.stroke();
    ctx.setLineDash([]);
    labelMidPath(ctx, pS1.x, pS1.y, pP0.x, pP0.y, "S₁P");
    labelMidPath(ctx, pS2.x, pS2.y, pP0.x, pP0.y, "S₂P");
    pin(s.s1x, s.s1y, "S₁", 1.2, false);
    pin(s.s2x, s.s2y, "S₂", 1.2, false);
    var hP = heightAt(state.px, state.py);
    pin(state.px, state.py, "P", Math.max(1.3, hP), true);
    ctx.font = "12px " + fontStack();
    var mid = projectPoint(0, 0, 0, cam);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    var tag = state.lang === "en" ? "coherent, in phase" : "相干、同相";
    ctx.fillStyle = "rgba(10,14,20,0.9)";
    var tw = ctx.measureText(tag).width;
    ctx.fillRect(mid.x + 8, mid.y + 8, tw + 8, 18);
    ctx.fillStyle = "#e8edf2";
    ctx.fillText(tag, mid.x + 12, mid.y + 17);
  }

  function draw3D() {
    var canvas = $("canvas3d");
    var overlay = $("canvas3dOverlay");
    if ($("wrap3d").hidden) return;
    var cssW = parseFloat(overlay.style.width) || overlay.clientWidth || 600;
    var cssH = parseFloat(overlay.style.height) || 420;
    var cam = camParams(cssW, cssH);
    var nx = state.gridQuality > 0.7 ? 80 : 44;
    var ny = state.gridQuality > 0.7 ? 56 : 32;
    var used = false;
    if (state.useGL && !state.glFailed) {
      if (!glRenderer) glRenderer = initGL(canvas);
      if (glRenderer && !glRenderer.lost()) {
        if (!glRenderer.grid || glRenderer.grid.nx !== nx) glRenderer.setGrid(nx, ny);
        used = renderGL(glRenderer, cam);
        if (!used) {
          state.glFailed = true;
          glRenderer = null;
        }
      } else {
        state.glFailed = true;
        glRenderer = null;
      }
    }
    if (!used) {
      state.canvas3dMode = "canvas";
      var ctx = null;
      try { ctx = canvas.getContext("2d"); } catch (e2) { ctx = null; }
      if (!ctx) {
        canvas = replaceCanvasKeepSize("canvas3d");
        try { ctx = canvas.getContext("2d"); } catch (e3) { ctx = null; }
      }
      if (!ctx) {
        state.fallback = "error";
        applyViewMode();
        return;
      }
      render3DCanvas(ctx, cam, Math.min(nx, 64), Math.min(ny, 44));
    } else {
      state.canvas3dMode = "gl";
    }
    draw3DOverlay(overlay, cam);
  }

  /* ---------- pulses (screen B) ---------- */
  function drawPulses(canvas, opposite) {
    var cssW = parseFloat(canvas.style.width) || canvas.clientWidth || 400;
    var cssH = parseFloat(canvas.style.height) || 140;
    var ctx = canvas.getContext("2d");
    var dpr = canvas.width / Math.max(cssW, 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#10151c";
    ctx.fillRect(0, 0, cssW, cssH);
    var midY = cssH * 0.55;
    ctx.strokeStyle = "#5c6670";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(12, midY);
    ctx.lineTo(cssW - 12, midY);
    ctx.stroke();
    var period = 3.2;
    var tau = pulseT % period;
    var travel = (cssW - 40);
    var x1 = 20 + travel * (tau / 2.2);
    var x2 = cssW - 20 - travel * (tau / 2.2);
    if (tau > 2.2) {
      x1 = 20 + travel;
      x2 = cssW - 20 - travel;
    }
    function pulse(xc, sign, color, dash) {
      ctx.beginPath();
      var first = true;
      for (var x = 8; x <= cssW - 8; x += 2) {
        var u = sign * 42 * Math.exp(-((x - xc) * (x - xc)) / (2 * 18 * 18));
        var y = midY - u;
        if (first) { ctx.moveTo(x, y); first = false; }
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      ctx.setLineDash(dash || []);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.globalAlpha = 0.85;
    pulse(x1, 1, "#e8edf2", []);
    pulse(x2, opposite ? -1 : 1, "#e8edf2", [8, 5]);
    ctx.globalAlpha = 1;
    ctx.beginPath();
    var first = true;
    for (var x = 8; x <= cssW - 8; x += 2) {
      var u1 = 42 * Math.exp(-((x - x1) * (x - x1)) / (2 * 18 * 18));
      var u2 = (opposite ? -1 : 1) * 42 * Math.exp(-((x - x2) * (x - x2)) / (2 * 18 * 18));
      var y = midY - (u1 + u2);
      if (first) { ctx.moveTo(x, y); first = false; }
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "#e8edf2";
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  /* ---------- extension (straight fringes only here) ---------- */
  function dimLine(ctx, x1, y1, x2, y2, label, labelSide) {
    var dx = x2 - x1, dy = y2 - y1;
    var len = Math.hypot(dx, dy) || 1;
    var ux = dx / len, uy = dy / len;
    var px = -uy * 6, py = ux * 6;
    var side = labelSide || 1;
    ctx.save();
    ctx.strokeStyle = "#e8edf2";
    ctx.lineWidth = 1.4;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.moveTo(x1 - px, y1 - py);
    ctx.lineTo(x1 + px, y1 + py);
    ctx.moveTo(x2 - px, y2 - py);
    ctx.lineTo(x2 + px, y2 + py);
    ctx.stroke();
    ctx.font = "bold 13px " + fontStack();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    var lx = (x1 + x2) / 2 + px * 2.4 * side;
    var ly = (y1 + y2) / 2 + py * 2.4 * side;
    var tw = ctx.measureText(label).width;
    ctx.fillStyle = "#10151c";
    ctx.fillRect(lx - tw / 2 - 3, ly - 8, tw + 6, 16);
    ctx.fillStyle = "#e8edf2";
    ctx.fillText(label, lx, ly);
    ctx.restore();
  }

  function drawExtension() {
    var canvas = $("canvasExt");
    if ($("extPanel").hidden) return;
    var cssW = parseFloat(canvas.style.width) || canvas.clientWidth || 500;
    var cssH = 240;
    fitOne(canvas, cssW, cssH, 2);
    var ctx = canvas.getContext("2d");
    var dpr = canvas.width / cssW;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#10151c";
    ctx.fillRect(0, 0, cssW, cssH);
    ctx.strokeStyle = "#c5ced8";
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, cssW - 1, cssH - 1);
    var D = 24, lam = state.lambda, a = state.a;
    var dy = lam * D / a;
    var left = 64, right = 86, top = 28, bottom = 44;
    var availW = cssW - left - right;
    var availH = cssH - top - bottom;
    var halfH = Math.max(a / 2, 1.3 * dy) + 0.4;
    var scale = Math.min(availW / D, availH / (2 * halfH));
    if (scale < 0.5) scale = 0.5;
    canvas.setAttribute("data-scale", String(scale));
    canvas.setAttribute("data-d-px", String(D * scale));
    canvas.setAttribute("data-a-px", String(a * scale));
    canvas.setAttribute("data-dy-px", String(dy * scale));
    var srcX = left;
    var screenX = left + D * scale;
    var midY = top + availH / 2;
    var s1y = midY - (a / 2) * scale;
    var s2y = midY + (a / 2) * scale;
    var screenTop = top;
    var screenBot = cssH - bottom + 8;
    ctx.fillStyle = "#dce3ea";
    ctx.fillRect(screenX, screenTop, 8, screenBot - screenTop);
    var n, yb, yd, halfW;
    for (n = -8; n <= 8; n++) {
      yb = midY + n * dy * scale;
      yd = midY + (n + 0.5) * dy * scale;
      halfW = Math.max(3, Math.min(8, dy * scale * 0.28));
      if (yb > screenTop && yb < screenBot) {
        ctx.fillStyle = "#f7f9fb";
        ctx.fillRect(screenX - 1, yb - halfW, 10, 2 * halfW);
        ctx.strokeStyle = "#1a1f26";
        ctx.lineWidth = 1;
        ctx.strokeRect(screenX - 1, yb - halfW, 10, 2 * halfW);
        ctx.fillStyle = "#e8edf2";
        ctx.fillRect(screenX + 8, yb - 1.5, 10, 3);
      }
      if (yd > screenTop && yd < screenBot) {
        ctx.fillStyle = "#1a1f26";
        ctx.fillRect(screenX - 1, yd - halfW * 0.7, 10, 1.4 * halfW);
      }
    }
    ctx.fillStyle = "#e8edf2";
    ctx.beginPath(); ctx.arc(srcX, s1y, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(srcX, s2y, 5, 0, Math.PI * 2); ctx.fill();
    ctx.font = "bold 13px " + fontStack();
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText("S₁", srcX - 10, s1y);
    ctx.fillText("S₂", srcX - 10, s2y);
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = "#e8edf2";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(srcX, midY);
    ctx.lineTo(screenX, midY);
    ctx.stroke();
    ctx.setLineDash([]);
    dimLine(ctx, srcX, Math.max(s2y, midY) + 16, screenX, Math.max(s2y, midY) + 16, "D", 1);
    dimLine(ctx, srcX - 28, s1y, srcX - 28, s2y, "a", -1);
    var yA = midY, yB = midY + dy * scale;
    if (Math.abs(yB - yA) > 8) {
      dimLine(ctx, screenX + 28, yA, screenX + 28, yB, "Δy", 1);
    }
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.font = "12px " + fontStack();
    ctx.fillStyle = "#e8edf2";
    var cap1 = state.lang === "en"
      ? "Far-field / small-angle approximation: nearly parallel straight fringes (extension only)."
      : "遠場／小角度近似：屏上近乎平行的直條紋（只在延展畫面）。";
    var cap2 = state.lang === "en"
      ? "D, a and Δy are drawn to the same scale."
      : "D、a、Δy 以同一比例繪製。";
    ctx.fillText(cap1, 10, cssH - 24);
    ctx.fillText(cap2, 10, cssH - 10);
  }


  function replaceCanvasKeepSize(id) {
    var old = $(id);
    if (!old || !old.parentNode) return old;
    var neu = old.cloneNode(false);
    neu.id = id;
    neu.width = old.width;
    neu.height = old.height;
    neu.style.cssText = old.style.cssText;
    old.parentNode.replaceChild(neu, old);
    return neu;
  }

  function fitOne(canvas, cssW, cssH, maxDpr) {
    var dpr = Math.min(window.devicePixelRatio || 1, maxDpr || 2);
    cssW = Math.max(120, Math.round(cssW));
    cssH = Math.max(80, Math.round(cssH));
    canvas.style.width = cssW + "px";
    canvas.style.height = cssH + "px";
    canvas.width = Math.max(1, Math.round(cssW * dpr));
    canvas.height = Math.max(1, Math.round(cssH * dpr));
  }

  function layoutCanvases() {
    if (state.screen !== "C" && state.screen !== "B") return;
    if (state.screen === "B") {
      ["pulseSame", "pulseOpp"].forEach(function (id) {
        var c = $(id);
        var w = c.parentElement.clientWidth || 400;
        fitOne(c, w, 140, 2);
      });
      return;
    }
    var host = $("stages");
    var w = host.clientWidth || 600;
    if (state.view === "both" && window.matchMedia && window.matchMedia("(min-width: 900px)").matches) {
      w = Math.floor((w - 12) / 2);
    }
    var h = Math.floor(Math.max(300, Math.min(540, w * 0.7)));
    if (state.mode === "demo") h = Math.max(h, 380);
    fitOne($("canvas2d"), w, h, 2);
    fitOne($("canvas3d"), w, h, 2);
    fitOne($("canvas3dOverlay"), w, h, 2);
    $("stage3d").style.height = h + "px";
    if (!$("extPanel").hidden) {
      var ew = $("extPanel").clientWidth || w;
      fitOne($("canvasExt"), ew - 8, 240, 2);
    }
  }

  function paint() {
    if (state.screen === "B") {
      layoutCanvases();
      drawPulses($("pulseSame"), false);
      drawPulses($("pulseOpp"), true);
    } else if (state.screen === "C") {
      updateReadings();
      if (!$("wrap2d").hidden) drawTopView($("canvas2d"));
      if (!$("wrap3d").hidden) draw3D();
      if (!$("extPanel").hidden) drawExtension();
    }
  }

  function loop(ts) {
    if (!lastTs) lastTs = ts;
    var dt = ts - lastTs;
    lastTs = ts;
    if (dt > 250) dt = 250;
    var moving = (state.screen === "C" && state.playing && !prefersReduced) ||
                 (state.screen === "B" && !prefersReduced);
    if (state.screen === "C" && state.playing && !prefersReduced) {
      state.t += dt / 1000;
    }
    if (state.screen === "B" && !prefersReduced) {
      pulseT += dt / 1000;
    }
    if (state.screen === "C" || state.screen === "B") paint();
    if (state.screen === "C" && !$("wrap3d").hidden && moving) {
      frameTimes.push(dt);
      if (frameTimes.length > 25) frameTimes.shift();
      if (frameTimes.length >= 20) {
        var sum = 0, i;
        for (i = 0; i < frameTimes.length; i++) sum += frameTimes[i];
        var avg = sum / frameTimes.length;
        if (avg > 70) slowCount++;
        else slowCount = Math.max(0, slowCount - 1);
        if (slowCount > 12 && state.gridQuality > 0.7) {
          state.gridQuality = 0.5;
          slowCount = 0;
          frameTimes = [];
        } else if (slowCount > 14 && state.gridQuality <= 0.7) {
          state.fallback = "slow";
          state.view = "top";
          applyViewMode();
          slowCount = 0;
        }
      }
    }
    requestAnimationFrame(loop);
  }

  function setMode(mode) {
    state.mode = mode;
    $("modeDemo").setAttribute("aria-pressed", mode === "demo" ? "true" : "false");
    $("modeStudent").setAttribute("aria-pressed", mode === "student" ? "true" : "false");
    $("startBtn").disabled = false;
  }

  function startApp() {
    if (!state.mode) return;
    showScreen("B");
    layoutCanvases();
  }

  function enterSim() {
    showScreen("C");
    applyViewMode();
    paint();
  }

  function resetAll(keepMode) {
    var mode = keepMode ? state.mode : null;
    var lang = state.lang;
    var screenKeep = keepMode ? "C" : "A";
    state.lambda = DEF_LAM;
    state.a = DEF_A;
    state.px = DEF_PX;
    state.py = DEF_PY;
    state.t = 0;
    state.playing = !prefersReduced;
    state.view = "top";
    state.showConst = true;
    state.showDest = true;
    state.ext = false;
    state.showGrating = false;
    state.persp = false;
    state.az = 0.62;
    state.el = 0.78;
    state.warnNear = false;
    state.fallback = null;
    state.gridQuality = 1;
    slowCount = 0;
    frameTimes = [];
    $("lamSlider").value = String(DEF_LAM);
    $("sepSlider").value = String(DEF_A);
    $("showConst").checked = true;
    $("showDest").checked = true;
    $("playWave").checked = state.playing;
    $("usePersp").checked = false;
    $("extToggle").checked = false;
    $("showGrating").checked = false;
    $("extBanner").hidden = true;
    $("extPanel").hidden = true;
    $("gratingNote").hidden = true;
    if (!keepMode) {
      state.mode = null;
      $("modeDemo").setAttribute("aria-pressed", "false");
      $("modeStudent").setAttribute("aria-pressed", "false");
      $("startBtn").disabled = true;
      showScreen("A");
    } else {
      state.mode = mode;
      applyViewMode();
      showScreen(screenKeep);
    }
    state.lang = lang;
    applyI18n();
    paint();
  }

  function setExt(on) {
    state.ext = !!on;
    $("extToggle").checked = state.ext;
    $("extBanner").hidden = !state.ext;
    $("extPanel").hidden = !state.ext;
    if (state.ext) {
      layoutCanvases();
      drawExtension();
    }
  }

  function pointerPos(ev, canvas) {
    var r = canvas.getBoundingClientRect();
    return { x: ev.clientX - r.left, y: ev.clientY - r.top };
  }

  function bindCanvas2d() {
    var c = $("canvas2d");
    c.addEventListener("pointerdown", function (ev) {
      if (state.screen !== "C" || $("wrap2d").hidden) return;
      ev.preventDefault();
      c.setPointerCapture(ev.pointerId);
      var p = pointerPos(ev, c);
      if (view2d) {
        placeP(view2d.fromX(p.x), view2d.fromY(p.y));
        drag = { kind: "p2d" };
        paint();
      }
    });
    c.addEventListener("pointermove", function (ev) {
      if (!drag || drag.kind !== "p2d") return;
      var p = pointerPos(ev, c);
      if (view2d) {
        placeP(view2d.fromX(p.x), view2d.fromY(p.y));
        paint();
      }
    });
    function endP() { if (drag && drag.kind === "p2d") drag = null; }
    c.addEventListener("pointerup", endP);
    c.addEventListener("pointercancel", endP);
  }

  function bindCanvas3d() {
    var c = $("canvas3dOverlay");
    c.addEventListener("pointerdown", function (ev) {
      if (state.screen !== "C" || $("wrap3d").hidden) return;
      ev.preventDefault();
      c.setPointerCapture(ev.pointerId);
      var p = pointerPos(ev, c);
      var cam = view3d;
      if (!cam) return;
      var head = projectPoint(state.px, state.py, Math.max(1.3, heightAt(state.px, state.py)), cam);
      var d = Math.hypot(p.x - head.x, p.y - head.y);
      if (d < 28) {
        drag = { kind: "p3d" };
        return;
      }
      drag = { kind: "rot", x: ev.clientX, y: ev.clientY, az: state.az, el: state.el };
    });
    c.addEventListener("pointermove", function (ev) {
      if (!drag) return;
      if (drag.kind === "rot") {
        var dx = ev.clientX - drag.x;
        var dy = ev.clientY - drag.y;
        state.az = drag.az + dx * 0.01;
        state.el = Math.max(0.18, Math.min(1.25, drag.el + dy * 0.008));
        paint();
      } else if (drag.kind === "p3d" && view3d) {
        var p = pointerPos(ev, c);
        var world = unprojectPlane(p.x, p.y, view3d);
        if (!world) {
          var best = null, bestD = 1e9, ix, iy, nx = 28, ny = 20;
          for (iy = 0; iy <= ny; iy++) {
            var y = Y_MIN + (Y_MAX - Y_MIN) * iy / ny;
            for (ix = 0; ix <= nx; ix++) {
              var x = X_MIN + (X_MAX - X_MIN) * ix / nx;
              var pr = projectPoint(x, y, 0, view3d);
              var dd = Math.hypot(pr.x - p.x, pr.y - p.y);
              if (dd < bestD) { bestD = dd; best = { x: x, y: y }; }
            }
          }
          world = best;
        }
        if (world) {
          placeP(world.x, world.y);
          paint();
        }
      }
    });
    function end3() { if (drag && (drag.kind === "p3d" || drag.kind === "rot")) drag = null; }
    c.addEventListener("pointerup", end3);
    c.addEventListener("pointercancel", end3);
  }

  function movePBy(dx, dy) {
    placeP(state.px + dx, state.py + dy);
    paint();
  }

  function bindUI() {
    $("modeDemo").addEventListener("click", function () { setMode("demo"); });
    $("modeStudent").addEventListener("click", function () { setMode("student"); });
    $("startBtn").addEventListener("click", startApp);
    $("toSimBtn").addEventListener("click", enterSim);
    $("skipBtn").addEventListener("click", enterSim);
    $("langBtn").addEventListener("click", function () {
      state.lang = state.lang === "zh" ? "en" : "zh";
      applyI18n();
      paint();
    });
    $("resetBtn").addEventListener("click", function () {
      if (state.screen === "A") resetAll(false);
      else resetAll(true);
    });
    $("resetSimBtn").addEventListener("click", function () { resetAll(true); });
    $("endBtn").addEventListener("click", function () { showScreen("F"); });
    $("backSimBtn").addEventListener("click", function () { showScreen("C"); applyViewMode(); paint(); });
    $("notesBtn").addEventListener("click", function () {
      $("notesDialog").hidden = false;
      $("closeNotesBtn").focus();
    });
    $("closeNotesBtn").addEventListener("click", function () {
      $("notesDialog").hidden = true;
      $("notesBtn").focus();
    });
    $("notesDialog").addEventListener("click", function (ev) {
      if (ev.target === $("notesDialog")) {
        $("notesDialog").hidden = true;
      }
    });
    $("viewTopBtn").addEventListener("click", function () { state.view = "top"; applyViewMode(); paint(); });
    $("view3dBtn").addEventListener("click", function () {
      if (state.fallback === "slow" || state.fallback === "error") {
        state.fallback = null;
        state.gridQuality = 0.5;
        slowCount = 0;
        frameTimes = [];
      }
      state.view = "t3d";
      applyViewMode();
      paint();
    });
    $("viewBothBtn").addEventListener("click", function () {
      if (state.fallback === "slow" || state.fallback === "error") {
        state.fallback = null;
        state.gridQuality = 0.5;
        slowCount = 0;
        frameTimes = [];
      }
      state.view = "both";
      applyViewMode();
      paint();
    });
    $("lamSlider").addEventListener("input", function () {
      state.lambda = Number($("lamSlider").value);
      paint();
    });
    $("sepSlider").addEventListener("input", function () {
      state.a = Number($("sepSlider").value);
      placeP(state.px, state.py);
      paint();
    });
    $("showConst").addEventListener("change", function () { state.showConst = $("showConst").checked; paint(); });
    $("showDest").addEventListener("change", function () { state.showDest = $("showDest").checked; paint(); });
    $("playWave").addEventListener("change", function () { state.playing = $("playWave").checked; });
    $("usePersp").addEventListener("change", function () {
      state.persp = $("usePersp").checked;
      $("perspNote").hidden = !state.persp || $("wrap3d").hidden;
      paint();
    });
    $("extToggle").addEventListener("change", function () { setExt($("extToggle").checked); paint(); });
    $("showGrating").addEventListener("change", function () {
      state.showGrating = $("showGrating").checked;
      $("gratingNote").hidden = !state.showGrating;
    });
    $("rotLeft").addEventListener("click", function () { state.az -= 0.18; paint(); });
    $("rotRight").addEventListener("click", function () { state.az += 0.18; paint(); });
    $("rotUp").addEventListener("click", function () { state.el = Math.min(1.25, state.el + 0.1); paint(); });
    $("rotDown").addEventListener("click", function () { state.el = Math.max(0.18, state.el - 0.1); paint(); });
    $("rotReset").addEventListener("click", function () { state.az = 0.62; state.el = 0.78; paint(); });
    bindCanvas2d();
    bindCanvas3d();
    window.addEventListener("resize", function () { layoutCanvases(); paint(); });
    window.addEventListener("keydown", function (ev) {
      if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
      var tag = (ev.target && ev.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      var key = ev.key;
      if (key === "Escape" && !$("notesDialog").hidden) {
        $("notesDialog").hidden = true;
        ev.preventDefault();
        return;
      }
      if (key === "l" || key === "L") {
        state.lang = state.lang === "zh" ? "en" : "zh";
        applyI18n();
        paint();
        ev.preventDefault();
        return;
      }
      if (key === "r" || key === "R") {
        if (state.screen === "A") resetAll(false);
        else if (state.screen !== "A") resetAll(true);
        ev.preventDefault();
        return;
      }
      if (state.screen === "C") {
        if (key === "1") { state.view = "top"; applyViewMode(); paint(); ev.preventDefault(); return; }
        if (key === "2") { state.view = "t3d"; state.fallback = null; applyViewMode(); paint(); ev.preventDefault(); return; }
        if (key === "3") { state.view = "both"; state.fallback = null; applyViewMode(); paint(); ev.preventDefault(); return; }
        var step = ev.shiftKey ? 0.05 : 0.25;
        if (key === "ArrowLeft") { movePBy(-step, 0); ev.preventDefault(); }
        if (key === "ArrowRight") { movePBy(step, 0); ev.preventDefault(); }
        if (key === "ArrowUp") { movePBy(0, step); ev.preventDefault(); }
        if (key === "ArrowDown") { movePBy(0, -step); ev.preventDefault(); }
      }
    });
  }

  function applyLaunchParams() {
    var q = {};
    var search = (location.search || "").replace(/^\?/, "");
    if (search) {
      search.split("&").forEach(function (part) {
        var kv = part.split("=");
        q[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || "").replace(/\+/g, " "));
      });
    }
    if (q.lang === "en") state.lang = "en";
    if (q.mode === "demo" || q.mode === "student") state.mode = q.mode;
    if (q.view === "top" || q.view === "t3d" || q.view === "both" || q.view === "3d") {
      state.view = q.view === "3d" ? "t3d" : q.view;
    }
    if (q.ext === "1" || q.ext === "true") state.ext = true;
    if (q.ext === "0" || q.ext === "false") state.ext = false;
    if (q.px) state.px = Number(q.px);
    if (q.py) state.py = Number(q.py);
    if (q.lambda) state.lambda = Number(q.lambda);
    if (q.a) state.a = Number(q.a);
    if (q.pause === "1") state.playing = false;
    if (q.persp === "1") state.persp = true;
    var shot = q.shot;
    if (shot === "start" || q.screen === "A") {
      /* stay on A, maybe preselect mode visually only if requested */
    } else if (shot === "pulses" || q.screen === "B") {
      if (!state.mode) state.mode = "demo";
      showScreen("B");
    } else if (shot === "end" || q.screen === "F") {
      if (!state.mode) state.mode = "demo";
      showScreen("F");
    } else if (shot || q.screen === "C") {
      if (!state.mode) state.mode = "demo";
      if (shot === "sim3d") state.view = "t3d";
      if (shot === "sim2d" || shot === "core") state.view = "top";
      if (shot === "both") state.view = "both";
      if (shot === "core") state.ext = false;
      showScreen("C");
      $("lamSlider").value = String(state.lambda);
      $("sepSlider").value = String(state.a);
      $("playWave").checked = state.playing;
      $("usePersp").checked = state.persp;
      setExt(state.ext);
      applyViewMode();
    }
    if (state.mode && $("startBtn")) {
      $("modeDemo").setAttribute("aria-pressed", state.mode === "demo" ? "true" : "false");
      $("modeStudent").setAttribute("aria-pressed", state.mode === "student" ? "true" : "false");
      $("startBtn").disabled = false;
    }
  }

  function init() {
    prefersReduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (prefersReduced) {
      state.playing = false;
    }
    bindUI();
    applyLaunchParams();
    if (state.lambda) $("lamSlider").value = String(state.lambda);
    if (state.a) $("sepSlider").value = String(state.a);
    $("playWave").checked = state.playing;
    applyI18n();
    layoutCanvases();
    paint();
    requestAnimationFrame(loop);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : this);
