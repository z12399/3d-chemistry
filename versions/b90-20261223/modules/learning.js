import {searchLessons,matchingTopicLessons} from './learning-search.js';
import {LESSON_PRINCIPLES,principleFor} from './lesson-principles.js';
import {LESSON_FIGURES} from './lesson-figures.js';
import {renderStudyGuide,renderHomeWorkbenches} from './study-guide.js';
import {EXAM_HEAT,topicHeat,heatLabel,heatClass,heatRank} from './exam-heat-data.js';
import {NOTE_UNITS} from './note-units-data.js';
import {examLessonReturnContext,withExamLessonReturn} from './exam-learning-bridge.js';
import {renderTopicStart,renderTopicFollowup} from './topic-start-navigation.js';
const flavonoidRetrievalDetailsByOwner=new WeakMap();
import {appendWorkbenchSummary} from './workbench-session.js';
import {proteinPathNoteSaver,dryingPathNoteSaver,fermentationPathNoteSaver,thermalEvidenceNoteSaver,enzymeEvidenceNoteSaver} from './study-path-host.js';
import {beginThermalRemedyReturn,thermalRemedyRouteContext,disposeThermalRemedyReturn,followThermalRemedyReturn,renderThermalRemedyReturnPrompt,renderThermalRemedyReturnLink} from './thermal-remedy-return.js';
import {renderAromaLearningFlow} from './aroma-learning-flow.js';
import {renderPigmentLearningFlow} from './pigment-learning-flow.js';
import {foundationRemedyContext,renderFoundationRemedyPrompt,renderFoundationLearningFlow} from './foundation-learning-flow.js';
import {proteinFunctionRemedyContext,renderProteinFunctionRemedyPrompt,renderProteinFunctionFlow} from './protein-function-flow.js';
import {processPrerequisiteRemedyContext,renderProcessPrerequisiteRemedyPrompt,renderProcessPrerequisiteFlow} from './process-prerequisite-flow.js';
import {microFoundationRemedyContext,renderMicroFoundationRemedyPrompt,renderMicroFoundationFlow} from './micro-foundation-flow.js';
import {lightTemperatureRemedyContext,renderLightTemperatureRemedyPrompt,renderLightTemperatureFlow} from './light-temperature-flow.js';
import {retentionSizeRemedyContext,renderRetentionSizeRemedyPrompt,renderRetentionSizeFlow} from './retention-size-flow.js';
const retentionSizeDetailsByOwner=new WeakMap();
const lightTemperatureDetailsByOwner=new WeakMap();
const microFoundationDetailsByOwner=new WeakMap();
const processPrerequisiteDetailsByOwner=new WeakMap();
const proteinFunctionDetailsByOwner=new WeakMap();
const foundationDetailsByOwner=new WeakMap();
const pigmentComparisonDetailsByOwner=new WeakMap();
const aromaLegacyDetailsByOwner=new WeakMap();
const enzymeProgressDetailsByOwner=new WeakMap();
import {GROWTH_ESTIMATION_LAB_ID} from './growth-estimation-model.js';
import {VITAMIN_C_LAB_ID} from './vitamin-c-model.js';
import {PIGMENT_LAB_ID} from './pigment-model.js';
import {EMULSION_LAB_ID} from './emulsion-model.js';
import {YOGURT_LAB_ID} from './yogurt-model.js';
import {MICRO_EVIDENCE_ID} from './micro-evidence-model.js';
import {HEAT_PENETRATION_ID} from './heat-penetration-model.js';
import {CALIBRATION_LAB_ID} from './calibration-model.js';
import {SENSORY_EXPERIMENT_IDS} from './sensory-threshold-model.js';
import {FOOD_ANALYSIS_ID} from './food-analysis-model.js';
import {pathContext,resolvePathView,resolvePathStations,decoratePath} from './learning-paths-model.js';
import {learningPathEntry,renderPathDirectory,renderPathOverview,renderPathBanner} from './learning-paths.js';
import {escapeHTML as esc, downloadText} from './storage.js';
import {LACTOSE_SITE_LESSON_ID} from './lactose-site-model.js';
import {subjectForCourse,subjectForPath,subjectNavigation,LEARNING_SUBJECTS,SUBJECT_CONNECTIONS} from './learning-subjects.js';
import {routePosition,renderSectionKicker,renderRouteStrip,unitPosition,renderUnitHead,renderUnitKicker,renderUnitStrip,renderExtrasHint,unitIdFromHash,unitSizeText,unitDoneCount,unitPoints,catalogHash} from './learning-route-model.js';
import {requiredTopics,unloadedTopicIds} from './curriculum-split.js';
import {processingOverview} from './processing-overview.js';
import {microbiologyOverview} from './microbiology-overview.js';
import {renderPractice,bindPractice,practiceReviewEntries} from './learning-practice.js';
import {allLessons, lessonPath as makeLessonPath, resolveLearningRoute, learningSummary, quizRecordState, WATER_QUIZ_V2_KEY, LESSON_STEPS, MAX_LEARNING_IMPORT_BYTES} from './learning-model.js';
import {learningNoteDraft,learningNoteDraftEntries,learningNoteMessage,learningNoteStatus,saveLearningNote,appendLearningNoteSummary} from './learning-note-model.js';
import {lazyActivity,syncActivity,loadActivityExport,COCOA_STRUCTURE_LAB_ID,BIOTICS_LAB_ID,MAILLARD_STORAGE_LAB_ID,SOY_FERMENTATION_LAB_ID,FERMENTATION_REDOX_LAB_ID,MICRO_RISK_LAB_ID,FLAVONOID_LAB_ID,MICRO_CELL_LAB_ID,PHAGE_LAB_ID,THERMAL_SIZE_LAB_ID,EVAPORATION_BALANCE_ID,PROTEIN_QUALITY_LAB_ID,RESIDENCE_TIME_LAB_ID,THERMAL_PROCESS_COMPARISON_LAB_ID,BLANCHING_EVIDENCE_LAB_ID,MEMBRANE_BALANCE_LAB_ID,SUPERCRITICAL_CO2_LAB_ID,MEAT_MAP_LAB_ID,OUTBREAK_LAB_ID,FREEZE_COLLAPSE_LAB_ID,NITROSATION_LAB_ID,OLEATE_OXIDATION_LAB_ID,RICE_MILLING_LAB_ID,QPCR_LAB_ID,XYLAN_LAB_ID,CANNING_HEADSPACE_LAB_ID,EXTRUSION_LAB_ID,MICRO_ENZYME_LAB_ID,SAKE_LAB_ID,STARCH_STRUCTURE_LAB_ID,STARCH_DATA_LAB_ID,FRYING_LAB_ID,DEPTH_EXPERIMENT_IDS,WATER_PHASE_IDS,SORPTION_LAB_ID,COLLOID_EXPERIMENT_IDS,PROCESSING_EXPERIMENT_IDS,MICROBIOLOGY_EXPERIMENT_IDS,THERMAL_HISTORY_EXPERIMENT_IDS,REFRIGERATION_EXPERIMENT_IDS,PSYCHROMETRIC_EXPERIMENT_IDS,DRYING_RATE_EXPERIMENT_IDS,OIL_REFINING_EXPERIMENT_IDS,AMINO_ACID_EXPERIMENT_IDS,PEPTIDE_EXPERIMENT_IDS,ENZYME_KINETICS_IDS,ELECTRON_WORKBENCH_IDS,ELECTRON_LIBRARY_IDS} from './activity-registry.js';
// 實驗室與 3D 檢視器等活動模組只在課程掛載時載入（見 activity-registry.js）。
// 宿主測試可在執行環境以同名全域函式注入假的 mount；瀏覽器中沒有這些全域，走延後載入。
const hostActivity=name=>typeof globalThis[name]==='function'?globalThis[name]:null;
const mountLactaseLab=lazyActivity('mountLactaseLab',hostActivity);
const mountSugarChairLab=lazyActivity('mountSugarChairLab',hostActivity);
const mountProteinStructureLab=lazyActivity('mountProteinStructureLab',hostActivity);
const mountRheologyLab=lazyActivity('mountRheologyLab',hostActivity);
const mountCocoaStructureEvidence=lazyActivity('mountCocoaStructureEvidence',hostActivity);
const mountBioticsEvidence=lazyActivity('mountBioticsEvidence',hostActivity);
const mountMaillardStorageLab=lazyActivity('mountMaillardStorageLab',hostActivity);
const mountSoyFermentationLab=lazyActivity('mountSoyFermentationLab',hostActivity);
const mountFermentationRedoxLab=lazyActivity('mountFermentationRedoxLab',hostActivity);
const mountGrowthEstimationLab=lazyActivity('mountGrowthEstimationLab',hostActivity);
const mountMicroRiskLab=lazyActivity('mountMicroRiskLab',hostActivity);
const mountFlavonoidStructureLab=lazyActivity('mountFlavonoidStructureLab',hostActivity);
const mountFlavonoidRetrievalLab=lazyActivity('mountFlavonoidRetrievalLab',hostActivity);
const mountMicroCellLab=lazyActivity('mountMicroCellLab',hostActivity);
const mountPhageLab=lazyActivity('mountPhageLab',hostActivity);
const mountThermalSizeLab=lazyActivity('mountThermalSizeLab',hostActivity);
const mountEvaporationBalanceLab=lazyActivity('mountEvaporationBalanceLab',hostActivity);
const mountPackageTransportLab=lazyActivity('mountPackageTransportLab',hostActivity);
const mountProteinQualityLab=lazyActivity('mountProteinQualityLab',hostActivity);
const mountProteinHydrationLab=lazyActivity('mountProteinHydrationLab',hostActivity);
const mountProteinSolventLab=lazyActivity('mountProteinSolventLab',hostActivity);
const mountLyoprotectantStorageLab=lazyActivity('mountLyoprotectantStorageLab',hostActivity);
const mountOsmoticDrivingLab=lazyActivity('mountOsmoticDrivingLab',hostActivity);
const mountRosDefenseLab=lazyActivity('mountRosDefenseLab',hostActivity);
const mountDnaRepairLab=lazyActivity('mountDnaRepairLab',hostActivity);
const mountGarlicReactionLab=lazyActivity('mountGarlicReactionLab',hostActivity);
const mountFermentationComparisonLab=lazyActivity('mountFermentationComparisonLab',hostActivity);
const mountLipidCleavageLab=lazyActivity('mountLipidCleavageLab',hostActivity);
const mountNattoAmmoniaLab=lazyActivity('mountNattoAmmoniaLab',hostActivity);
const mountInjuredCellLab=lazyActivity('mountInjuredCellLab',hostActivity);
const mountHeterocycleOriginLab=lazyActivity('mountHeterocycleOriginLab',hostActivity);
const mountRadicalLedgerLab=lazyActivity('mountRadicalLedgerLab',hostActivity);
const mountProteinChargeLab=lazyActivity('mountProteinChargeLab',hostActivity);
const mountSporeSurvivalLab=lazyActivity('mountSporeSurvivalLab',hostActivity);
const mountMoistureBasisLab=lazyActivity('mountMoistureBasisLab',hostActivity);
const mountDryerAirLab=lazyActivity('mountDryerAirLab',hostActivity);
const mountHurdleTableLab=lazyActivity('mountHurdleTableLab',hostActivity);
const mountIllnessMechanismLab=lazyActivity('mountIllnessMechanismLab',hostActivity);
const mountThermalResistanceLab=lazyActivity('mountThermalResistanceLab',hostActivity);
const mountGlycosideAbsorptionLab=lazyActivity('mountGlycosideAbsorptionLab',hostActivity);
const mountProteinPathLab=lazyActivity('mountProteinPathLab',hostActivity);
const mountFermentationPathLab=lazyActivity('mountFermentationPathLab',hostActivity);
const mountThermalEvidenceLab=lazyActivity('mountThermalEvidenceLab',hostActivity);
const mountEnzymeEvidenceLab=lazyActivity('mountEnzymeEvidenceLab',hostActivity);
const mountAromaEvidenceLab=lazyActivity('mountAromaEvidenceLab',hostActivity);
const mountPigmentComparisonLab=lazyActivity('mountPigmentComparisonLab',hostActivity);
const mountHfcsFoundationLab=lazyActivity('mountHfcsFoundationLab',hostActivity);
const mountUnsaponifiableFoundationLab=lazyActivity('mountUnsaponifiableFoundationLab',hostActivity);
const mountProteinFunctionLab=lazyActivity('mountProteinFunctionLab',hostActivity);
const mountProcessPrerequisiteLab=lazyActivity('mountProcessPrerequisiteLab',hostActivity);
const mountMicroFoundationLab=lazyActivity('mountMicroFoundationLab',hostActivity);
const mountLightTemperatureLab=lazyActivity('mountLightTemperatureLab',hostActivity);
const mountRetentionSizeLab=lazyActivity('mountRetentionSizeLab',hostActivity);
const mountDryingPathLab=lazyActivity('mountDryingPathLab',hostActivity);
const mountBrowningComparisonLab=lazyActivity('mountBrowningComparisonLab',hostActivity);
const mountUnsaponifiableLab=lazyActivity('mountUnsaponifiableLab',hostActivity);
const mountPoultryContaminationLab=lazyActivity('mountPoultryContaminationLab',hostActivity);
const mountNutrientRetentionLab=lazyActivity('mountNutrientRetentionLab',hostActivity);
const mountResveratrolEvidenceLab=lazyActivity('mountResveratrolEvidenceLab',hostActivity);
const mountAminoStereoLab=lazyActivity('mountAminoStereoLab',hostActivity);
const mountHydrolysisIdentifiabilityLab=lazyActivity('mountHydrolysisIdentifiabilityLab',hostActivity);
const mountProteinQualityAxesLab=lazyActivity('mountProteinQualityAxesLab',hostActivity);
const mountPrecisionFermentationLab=lazyActivity('mountPrecisionFermentationLab',hostActivity);
const mountFeedbackInhibitionLab=lazyActivity('mountFeedbackInhibitionLab',hostActivity);
const mountCompetitiveExclusionLab=lazyActivity('mountCompetitiveExclusionLab',hostActivity);
const mountCheeseProcessLab=lazyActivity('mountCheeseProcessLab',hostActivity);
const mountMaltingBeerLab=lazyActivity('mountMaltingBeerLab',hostActivity);
const mountSeafoodHazardLab=lazyActivity('mountSeafoodHazardLab',hostActivity);
const mountMisoSaltLab=lazyActivity('mountMisoSaltLab',hostActivity);
const mountEthanolPartitionLab=lazyActivity('mountEthanolPartitionLab',hostActivity);
const mountPigmentJointLab=lazyActivity('mountPigmentJointLab',hostActivity);
const mountMnDefenseLab=lazyActivity('mountMnDefenseLab',hostActivity);
const mountColdRegionLab=lazyActivity('mountColdRegionLab',hostActivity);
const mountPackageFunctionsLab=lazyActivity('mountPackageFunctionsLab',hostActivity);
const mountDryingChainLab=lazyActivity('mountDryingChainLab',hostActivity);
const mountFermentationStateLab=lazyActivity('mountFermentationStateLab',hostActivity);
const mountResidenceTimeLab=lazyActivity('mountResidenceTimeLab',hostActivity);
const mountThermalProcessComparisonLab=lazyActivity('mountThermalProcessComparisonLab',hostActivity);
const mountBlanchingEvidenceLab=lazyActivity('mountBlanchingEvidenceLab',hostActivity);
const mountMembraneBalanceLab=lazyActivity('mountMembraneBalanceLab',hostActivity);
const mountSupercriticalCo2Lab=lazyActivity('mountSupercriticalCo2Lab',hostActivity);
const mountMeatMapLab=lazyActivity('mountMeatMapLab',hostActivity);
const mountOutbreakEvidenceLab=lazyActivity('mountOutbreakEvidenceLab',hostActivity);
const mountFreezeCollapseLab=lazyActivity('mountFreezeCollapseLab',hostActivity);
const mountNitrosationLab=lazyActivity('mountNitrosationLab',hostActivity);
const mountOleateOxidationLab=lazyActivity('mountOleateOxidationLab',hostActivity);
const mountRiceMillingLab=lazyActivity('mountRiceMillingLab',hostActivity);
const mountQpcrLab=lazyActivity('mountQpcrLab',hostActivity);
const mountXylanXylitolLab=lazyActivity('mountXylanXylitolLab',hostActivity);
const mountCanningHeadspaceLab=lazyActivity('mountCanningHeadspaceLab',hostActivity);
const mountExtrusionLab=lazyActivity('mountExtrusionLab',hostActivity);
const mountMicrobialEnzymeLab=lazyActivity('mountMicrobialEnzymeLab',hostActivity);
const mountSakeFermentationLab=lazyActivity('mountSakeFermentationLab',hostActivity);
const mountTagHydrolysisLab=lazyActivity('mountTagHydrolysisLab',hostActivity);
const mountVitaminCLab=lazyActivity('mountVitaminCLab',hostActivity);
const mountPigmentLab=lazyActivity('mountPigmentLab',hostActivity);
const mountEmulsionLab=lazyActivity('mountEmulsionLab',hostActivity);
const mountYogurtLab=lazyActivity('mountYogurtLab',hostActivity);
const mountMicroEvidenceLab=lazyActivity('mountMicroEvidenceLab',hostActivity);
const mountHeatPenetrationLab=lazyActivity('mountHeatPenetrationLab',hostActivity);
const mountCalibrationLab=lazyActivity('mountCalibrationLab',hostActivity);
const mountSensoryLab=lazyActivity('mountSensoryLab',hostActivity);
const mountFoodAnalysisLab=lazyActivity('mountFoodAnalysisLab',hostActivity);
const mountStarchStructureLab=lazyActivity('mountStarchStructureLab',hostActivity);
const mountStarchDataLab=lazyActivity('mountStarchDataLab',hostActivity);
const mountFryingDataLab=lazyActivity('mountFryingDataLab',hostActivity);
const mountExperiment=lazyActivity('mountExperiment',hostActivity);
const mountDepthExperiment=lazyActivity('mountDepthExperiment',hostActivity);
const mountLipidSites=lazyActivity('mountLipidSites',hostActivity);
const mountLipidProducts=lazyActivity('mountLipidProducts',hostActivity);
const mountWaterPhaseExperiment=lazyActivity('mountWaterPhaseExperiment',hostActivity);
const mountSorptionDataLab=lazyActivity('mountSorptionDataLab',hostActivity);
const mountColloidExperiment=lazyActivity('mountColloidExperiment',hostActivity);
const mountProcessingExperiment=lazyActivity('mountProcessingExperiment',hostActivity);
const mountMicrobiologyExperiment=lazyActivity('mountMicrobiologyExperiment',hostActivity);
const mountThermalHistoryExperiment=lazyActivity('mountThermalHistoryExperiment',hostActivity);
const mountRefrigerationExperiment=lazyActivity('mountRefrigerationExperiment',hostActivity);
const mountPsychrometricExperiment=lazyActivity('mountPsychrometricExperiment',hostActivity);
const mountDryingRateExperiment=lazyActivity('mountDryingRateExperiment',hostActivity);
const mountOilRefiningExperiment=lazyActivity('mountOilRefiningExperiment',hostActivity);
const mountAminoAcidExperiment=lazyActivity('mountAminoAcidExperiment',hostActivity);
const mountPeptideExperiment=lazyActivity('mountPeptideExperiment',hostActivity);
const mountEnzymeKinetics=lazyActivity('mountEnzymeKinetics',hostActivity);
const mountElectronWorkbench=lazyActivity('mountElectronWorkbench',hostActivity);
const mountElectronLibrary=lazyActivity('mountElectronLibrary',hostActivity);
const mountLactoseSiteLab=lazyActivity('mountLactoseSiteLab',hostActivity);
const mountHfcsProcessLab=lazyActivity('mountHfcsProcessLab',hostActivity);
const readFlavonoidExposure=syncActivity('readFlavonoidExposure',()=>({status:'unknown',seenCaseIds:null,referenceOpened:null,sourceIds:null}),hostActivity);
const noteFlavonoidReferenceExposure=syncActivity('noteFlavonoidReferenceExposure',(owner,key)=>{loadActivityExport('noteFlavonoidReferenceExposure').then(note=>note(owner,key)).catch(()=>{});return true;},hostActivity);
const hasUnsavedElectronDrafts=syncActivity('hasUnsavedElectronDrafts',false,hostActivity);
const hasUnsavedElectronLibraryDrafts=syncActivity('hasUnsavedElectronLibraryDrafts',false,hostActivity);
const hasUnsavedElectronSandboxDrafts=syncActivity('hasUnsavedElectronSandboxDrafts',false,hostActivity);

const arrow = '<span aria-hidden="true">↗</span>';
const steps = ['讀課文','動手試試','做練習題'];
// 三個分頁的名稱（b49）：第二個分頁有互動工具時叫「動手試試」，沒有工具時是一個食品例子
const stepName=(lesson,i)=>i===1&&!lesson?.activity?'看食品例子':steps[i];
const CARB_FOCUS_ID = 'carb-ring-chain';
// The application creates a studio on each route change. Keep only this lesson's
// unsaved note with its existing progress object, including an intentional blank.
const carbNoteDrafts = new WeakMap();
const electronUnloadOwners = new WeakSet();
const lactoseLibraryDetailsByOwner = new WeakMap();
function protectUnsavedElectronDrafts(owner) {
  if (!owner || (typeof owner!=='object' && typeof owner!=='function') || electronUnloadOwners.has(owner) || typeof window==='undefined' || !window.addEventListener) return;
  // The listener belongs to this document's progress owner, so failed drafts
  // remain protected even after navigating away from the workbench.
  window.addEventListener('beforeunload',event=>{
    if (!hasUnsavedElectronDrafts(owner) && !hasUnsavedElectronSandboxDrafts(owner) && !hasUnsavedElectronLibraryDrafts(owner)) return;
    event.preventDefault(); event.returnValue='';
  });
  electronUnloadOwners.add(owner);
}
// 考題方向與主題熱度（資料來自 exam-heat-data.js，由考古題地圖產生）
const EXAM_MAP_HASH={chemistry:'chem',processing:'proc',microbiology:'micro'};
function sortByHeat(subjectId,topics){return topics.map((t,i)=>({t,i,h:topicHeat(subjectId,t.id)})).sort((a,b)=>{const pa=heatRank(a.h),pb=heatRank(b.h);if((pa>0)!==(pb>0))return pa>0?-1:1;return a.i-b.i;}).map(x=>x.t);}
// b43：「占分最高」改列課（各節近兩年對應分數加總，連到課頁）；路線讀不到才退回主題熱度
function renderSubjectDirection(subject,course,model=null){const heat=EXAM_HEAT[subject.id];if(!heat)return '';const units=model?.subjects?.find(s=>s.id===subject.id)?.units||[];const topUnits=units.map(u=>({u,p:unitPoints(u)})).filter(x=>x.p>0).sort((a,b)=>b.p-a.p).slice(0,3);const hot=Object.entries(heat.topics).filter(([,h])=>h.shareP>0).sort((a,b)=>b[1].shareP-a[1].shareP).slice(0,3).map(([id,h])=>({id,h,title:course?.topics?.find(t=>t.id===id)?.title||id}));const top=topUnits.length?`分數最多的課：${topUnits.map(({u,p})=>`<a href="${esc(u.hash)}">${esc(u.short)} ${Math.round(p*10)/10} 分</a>`).join(' · ')}`:`占分最高：${hot.map(x=>`<a href="#${subject.root}/${x.id}">${esc(x.title)} ${x.h.shareP}%</a>`).join(' · ')}`;return `<section class="study-exam-direction study-exam-direction-compact" aria-label="${esc(subject.title)}：近兩年考什麼"><p><b>近兩年考什麼：</b>${esc(heat.direction[0]||'')}</p><p class="study-exam-direction-links">${top}　<a href="./past-exams.html#${EXAM_MAP_HASH[subject.id]}">看考題分析 →</a>　<a href="./study-plan.html#${EXAM_MAP_HASH[subject.id]}">依考試重點排的讀書清單 →</a>　<a href="./route.html#${EXAM_MAP_HASH[subject.id]}">照原理順序的學習路線 →</a></p></section>`;}

export class LearningStudio {
  constructor(root, {course, progress, courses={}, progresses={}, pathPositions=null, loader=null, routeSource=null, onSearch=()=>{}, molecules = [], onNavigate, onActivity, onToast = () => {}, onExport = downloadText, onAfterRender=()=>{}}) {
    Object.assign(this, {root, course, progress, molecules, onNavigate, onActivity, onToast, onExport,onAfterRender});
    // routeSource（b41）：學習路線模型 {model, pending()}；model 還沒讀到時 pending() 回傳 Promise。沒有（測試）就當作不在路線上。
    this.routeSource=routeSource;
    // loader：課程目錄模式下抓主題課文（curriculum-split.js）。沒有 loader（整包課程、測試）時所有主題視為已載入，render 同步完成。
    this.loader=loader;
    this.disposals = []; this.query = ''; this.searchScope='all'; this.renderEpoch = 0;
    this.subject=subjectForCourse(course); this.base='#'+this.subject.root; this.courses={...courses,[this.subject.id]:course}; this.progresses={...progresses,[this.subject.id]:progress}; this.pathPositions=pathPositions; this.positions=pathPositions; this.onSearch=onSearch; this.pathContext=null;
    if(!carbNoteDrafts.has(progress))carbNoteDrafts.set(progress,new Map());
    this.carbNoteDrafts=carbNoteDrafts.get(progress);
    protectUnsavedElectronDrafts(progress);
  }
  /** 這一節在學習路線上的位置（b41：一課＝一個完整的主題，裡面分小節）；跨科專題有自己的順序，不疊上路線。 */
  routeAt(lesson){
    if(this.pathContext||!lesson||!this.routeSource?.model)return null;
    try{return routePosition(this.routeSource.model,lesson.id);}catch{return null;}
  }
  /** b43：這一節屬於哪一課、前後是哪一節（全站每個小節都有）；跨科專題有自己的順序，不疊上課。 */
  unitAt(lesson){
    if(this.pathContext||!lesson||!this.routeSource?.model)return null;
    try{return unitPosition(this.routeSource.model,lesson.id);}catch{return null;}
  }
  /** 做過自測（選過答案）的小節；任何一科的紀錄都算（同一節可能放在別科的課裡）。 */
  doneIn(sections){
    const done=new Set();
    for(const s of sections||[])if(Object.values(this.progresses||{}).some(p=>Number.isInteger(p?.data?.records?.[s.id]?.answer)))done.add(s.id);
    return done;
  }
  routeDone(position){return this.doneIn(position?.line?.stops);}
  /** 課文頁的頁頭（b43：每一個小節）：課名（h1）→ 小節導覽（全貌、第一輪、收起來的延伸）→ 第 n 節＋小節標題（h2）→ 提問 → 承接句與上一節／下一節。
   *  整課只有一個小節：小節標題仍是 h1，加上安靜小字與承接句。不屬於任何一課（路線讀不到）：維持原本的版面。 */
  lessonHead(lesson){
    // 有「答案卷上寫這幾句」的小節，頁面下方就是考題原文，節名下面不再重複一個問句
    const pos=this.unitAt(lesson),question=lesson.examAnswer?.length?'':`<p class="study-lesson-question">${esc(lesson.question)}</p>`;
    if(!pos)return `<header class="learning-heading learning-question"><h1>${esc(lesson.title)}</h1>${question}</header>`;
    const rp=pos.route;
    if(pos.single&&rp)return `<header class="learning-heading learning-question">${renderSectionKicker(rp)}<h1>${esc(lesson.title)}</h1>${question}</header>${renderRouteStrip(rp)}`;
    const short=pos.unit.short,title=short&&lesson.title.startsWith(short+'：')?lesson.title.slice(short.length+1):lesson.title;
    const kicker=rp?renderSectionKicker({...rp,single:false}):renderUnitKicker(pos);
    const strip=rp?renderRouteStrip(rp)+renderExtrasHint(pos):renderUnitStrip(pos);
    return `${renderUnitHead(pos,this.doneIn(pos.unit.sections))}<header class="learning-heading learning-question section-head">${kicker}<h2 class="section-title">${esc(title)}</h2>${question}</header>${strip}`;
  }
  sectionsOf(topic){
    const byId=new Map(topic.lessons.map(l=>[l.id,l]));
    const list=Array.isArray(topic.sections)?topic.sections.map(s=>({title:s.title||'',lessons:(s.lessons||[]).map(id=>byId.get(id)).filter(Boolean)})).filter(s=>s.lessons.length):[];
    return list.length&&list.reduce((n,s)=>n+s.lessons.length,0)===topic.lessons.length?list:[{title:'',lessons:topic.lessons}];
  }
  sectionedUnits(topic){
    return this.sectionsOf(topic).map(section=>(section.title?`<h3 class="study-unit-section">${esc(section.title)}</h3>`:'')+section.lessons.map(lesson=>this.unitRow(topic,lesson,topic.lessons.indexOf(lesson))).join('')).join('');
  }
  lessonPath(topic,lesson,step='understand'){
    const canonical=makeLessonPath(topic,lesson,step,this.subject.root);
    const destination=this.pathContext?decoratePath(canonical,this.pathContext.path.id,this.courses):canonical;
    return withExamLessonReturn(destination,this.examReturnContext);
  }
  nextAction(lesson){
    if(this.pathContext){
      const {path,index}=this.pathContext,next=resolvePathStations(path,this.courses)[index+1];
      return next?.available?{href:decoratePath(makeLessonPath(next.topic,next.lesson,'understand',LEARNING_SUBJECTS[next.subject].root),path.id,this.courses),label:'下一節：'+next.label}:{href:'#paths/'+path.id,label:next?'回到專題看下一節':'回到專題'};
    }
    // b43：照課走——第一輪的最後一節接下一課；延伸小節的最後一節回到課頁；第一輪以外的課讀完接同科下一課（見 unitPosition）
    const pos=this.unitAt(lesson);
    if(pos?.next)return {href:pos.next.href,label:pos.next.primary,route:true};
    const {topic}=this.route,next=topic.lessons[topic.lessons.indexOf(lesson)+1];
    return {href:next?this.lessonPath(topic,next):this.base+'/'+topic.id,label:next?'下一節：'+next.title:'回到本章目錄'};
  }
  connections(lesson){
    const targets=SUBJECT_CONNECTIONS.flatMap(pair=>{const index=pair.findIndex(([subject,id])=>subject===this.subject.id&&id===lesson.id);return index<0?[]:[pair[1-index]];});
    const links=targets.map(([id,lessonId])=>{const entry=allLessons(this.courses[id]).find(({lesson:l})=>l.id===lessonId);return entry?{...entry,subject:LEARNING_SUBJECTS[id]}:null;}).filter(Boolean);
    return links.length?`<details class="learning-connections"><summary>其他學科的相關小節</summary><nav aria-label="跨科延伸">${links.map(({topic:t,lesson:l,subject})=>{const canonical=makeLessonPath(t,l,'understand',subject.root),href=this.pathContext?decoratePath(canonical,this.pathContext.path.id,this.courses):canonical,station=href!==canonical?pathContext(href,this.courses):null;const scope=station?` · 這個專題的第 ${station.index+1} 節（可以跳著讀）`:this.pathContext?' · 一般課程（離開此路徑）':'';return `<a href="${esc(href)}"><small>${esc(subject.title)}${esc(scope)}</small>${esc(l.title)} ↗</a>`;}).join('')}</nav></details>`:'';
  }
  dispose() { disposeThermalRemedyReturn(this.progresses?.microbiology,this.foundationRemedy); this.renderEpoch++; this.disposals.splice(0).forEach(fn => fn()); this.root.removeAttribute?.('data-learning-lesson'); this.root.removeAttribute?.('data-learning-step'); }
  navigate(path) { this.onNavigate(path); }
  /** 這個路由還缺哪些主題課文：課程與主題頁要該主題；複習頁要整科；有關鍵字的目錄頁要搜尋範圍內各科全部主題。 */
  missingTopics(hash) {
    if(!this.loader)return [];
    return requiredTopics(hash,this.subject,this.courses,{scopeFor:scope=>Object.hasOwn(LEARNING_SUBJECTS,scope)?scope:'all'})
      .map(({subjectId,topicIds})=>({subjectId,topicIds:unloadedTopicIds(this.courses[subjectId],topicIds)})).filter(({topicIds})=>topicIds.length);
  }
  render(hash) {
    const missing=this.missingTopics(hash);
    // 學習路線模型還沒讀到就一起等（只等一次；讀不到就當作不在路線上），課文頁才不會先畫一版再換頁頭
    const routeWait=this.routeSource?.pending?.()||null;
    if(!missing.length&&!routeWait){this.renderNow(hash);return;}
    // 先顯示載入中，抓完該路由需要的主題課文；期間路由改變（renderEpoch 變了）就不再渲染舊路由。
    this.dispose();
    const epoch=this.renderEpoch;
    this.route={view:'loading'};this.renderHash=hash;this.pathContext=null;this.examReturnContext=null;this.foundationRemedy=null;
    this.root.setAttribute?.('data-view','loading');
    this.root.className='learning-studio learning-'+this.subject.id;
    this.root.innerHTML=this.loadingView();
    Promise.all([missing.length?this.loader.ensure(missing,this.courses):null,routeWait]).then(()=>{if(this.renderEpoch!==epoch)return;this.renderNow(hash);},error=>{
      if(this.renderEpoch!==epoch)return;
      this.root.innerHTML=this.loadErrorView(error);
      const retry=this.root.querySelector?.('#learning-load-retry');if(retry)retry.onclick=()=>this.render(hash);
      const heading=this.root.querySelector?.('h1');if(heading){heading.tabIndex=-1;heading.focus?.({preventScroll:true});}
    });
  }
  loadingView() { return `${this.topbar()}<div class="learning-empty learning-loading" aria-busy="true"><p role="status">課程內容載入中…</p></div>`; }
  loadErrorView(error) { return `${this.topbar()}<div class="learning-empty"><h1>課程內容暫時無法載入</h1><p>${esc(error?.message||'請確認網路連線後再試。')}</p><p><button type="button" id="learning-load-retry" class="button-primary">重新載入</button> <a href="${this.base}/map">回到課程 →</a></p></div>`; }
  renderNow(hash) {
    this.dispose();
    // Read other same-origin windows before computing home/resume or lesson UI.
    // refresh preserves this window's unsaved/conflicting drafts.
    this.progress.refresh?.();
    this.route = hash === '#guide' ? {view:'guide'} : resolvePathView(hash) || (/^#paths(?:[/?]|$)/.test(hash)?{view:'path',id:''}:unitIdFromHash(hash)?{view:'course',id:unitIdFromHash(hash)}:resolveLearningRoute(hash, this.course));
    this.renderHash=hash;this.examReturnContext=examLessonReturnContext(hash);
    this.pathContext=pathContext(this.examReturnContext?.pathContextHash||hash,this.courses);
    this.thermalSourceHash=hash;
    const thermalReturn=thermalRemedyRouteContext(this.progresses.microbiology,hash,this.courses);this.thermalReturnFocus=thermalReturn.focus;
    this.foundationRemedy=this.route.view==='lesson'?(foundationRemedyContext(hash,this.subject.id,this.route.lesson.id,this.route.step)||proteinFunctionRemedyContext(hash,this.subject.id,this.route.lesson.id,this.route.step)||processPrerequisiteRemedyContext(hash,this.subject.id,this.route.lesson.id,this.route.step)||microFoundationRemedyContext(hash,this.subject.id,this.route.lesson.id,this.route.step)||lightTemperatureRemedyContext(hash,this.subject.id,this.route.lesson.id,this.route.step)||retentionSizeRemedyContext(hash,this.subject.id,this.route.lesson.id,this.route.step)||thermalReturn.remedy):null;
    const query=new URLSearchParams(String(hash).split('?')[1]||'');
    this.invalidPathContext=query.has('path')&&!this.pathContext;
    this.query=this.route.view==='map'?(query.get('q')||'').slice(0,120):'';
    this.searchScope=Object.hasOwn(LEARNING_SUBJECTS,query.get('scope'))?query.get('scope'):'all';
    this.root.setAttribute?.('data-view',this.route.view);
    if (this.route.view === 'lesson') {
      const canonical=makeLessonPath(this.route.topic,this.route.lesson,this.route.step,this.subject.root);
      this.progress.visit(canonical);
      if(this.pathContext)this.pathPositions?.visit(this.pathContext.path.id,canonical,this.courses);
    }
    if(['paths','path','map','course','home'].includes(this.route.view))Object.values(this.progresses).forEach(p=>p?.refresh?.());
    this.root.className = 'learning-studio learning-'+this.subject.id;
    if(this.isFocusedCarb()){
      this.root.setAttribute('data-learning-lesson',CARB_FOCUS_ID);
      this.root.setAttribute('data-learning-step',this.route.step);
    }else{
      this.root.removeAttribute?.('data-learning-lesson');
      this.root.removeAttribute?.('data-learning-step');
    }
    this.root.innerHTML = this.route.view === 'guide' ? renderStudyGuide(this.courses) : this.route.view === 'paths' ? renderPathDirectory(this) : this.route.view === 'path' ? renderPathOverview(this.route.id,this) : this.route.view === 'home' ? this.home() : this.route.view === 'map' ? this.map() : this.route.view === 'topic' ? this.topic() : this.route.view === 'course' ? this.coursePage() : this.route.view === 'lesson' ? this.lesson() : this.route.view === 'review' ? this.review() : this.missing();
    this.root.querySelectorAll('[data-learn-go]').forEach(el => el.onclick = () => this.navigate(el.dataset.learnGo));
    this.bind();
    // 手機上小節導覽是一列可左右捲：把目前這一節捲到中間，前後兩節都露出一點
    const secHere=this.root.querySelector?.('.course-sections [aria-current]'),secList=secHere?.closest?.('ol');
    if(secHere&&typeof secHere.getBoundingClientRect==='function'&&secList.scrollWidth>secList.clientWidth){const here=secHere.getBoundingClientRect(),box=secList.getBoundingClientRect();secList.scrollLeft+=here.left-box.left-(box.width-here.width)/2;}
    const heading=this.root.querySelector('h1');
    if(heading){heading.tabIndex=-1;heading.focus?.({preventScroll:true});}
    if(this.foundationRemedy){
      const r=this.foundationRemedy,target=this.root.querySelector(r.target==='equation'?'[data-foundation-equation]':'[data-foundation-paragraph="'+r.index+'"]'),status=this.root.querySelector('[data-foundation-remedy-status]');
      if(target&&typeof target.textContent==='string'&&target.textContent.includes(r.expectedQuote)){target.setAttribute?.('data-foundation-focused','true');target.tabIndex=-1;target.focus?.({preventScroll:true});target.scrollIntoView?.({block:'center',behavior:'auto'});if(['juice-mass-basis','fermentation-cfu'].includes(r.token)){const epoch=this.renderEpoch;requestAnimationFrame(()=>{if(this.renderEpoch!==epoch||window.location.hash!==hash||!this.root.isConnected||!target.isConnected||!this.root.contains(target)||!target.textContent.includes(r.expectedQuote)||document.activeElement!==target)return;target.scrollIntoView?.({block:'center',behavior:'auto'});});}}
      else if(status)status.textContent='這次未能自動定位指定文字，請依上方段落與引文核對；沒有改選別段。';
    }
    if(this.thermalReturnFocus){const target=this.root.querySelector(this.route.view==='path'?'#thermal-evidence-path-lab':'#thermal-evidence-lesson-lab');if(target){target.tabIndex=-1;target.focus?.({preventScroll:true});target.scrollIntoView?.({block:'center',behavior:'auto'});}}
    if(hash==='#paths/fermentation-evidence-chain?focus=integration'){const epoch=this.renderEpoch;requestAnimationFrame(()=>{if(this.renderEpoch!==epoch||window.location.hash!==hash||!this.root.isConnected||document.activeElement!==heading)return;const target=this.root.querySelector('#fermentation-path-practice');if(target){target.tabIndex=-1;target.focus?.({preventScroll:true});target.scrollIntoView?.({block:'start',behavior:'auto'});}});}
    this.onAfterRender({owner:this,route:this.route,hash,renderEpoch:this.renderEpoch});
  }
  topbar(label = '') {
    const topic=this.route?.topic,lesson=this.route?.lesson,isLesson=this.route?.view==='lesson';
    const record=isLesson?this.progress.data.records[lesson.id]||{}:{};
    // b90：課文是筆記的詳細版；每一節都能回到那一課的考前筆記
    const note=isLesson&&NOTE_UNITS[this.unitAt(lesson)?.unit.id];
    const meta=isLesson?`<div class="learning-lesson-meta${this.isFocusedCarb()?' learning-carb-context':''}">${note?`<a class="lesson-note-link" href="./note.html#${esc(note[0])}">考前筆記 →</a>`:''}${this.pathContext?'':`<span class="learning-lesson-count" hidden>第 ${topic.lessons.indexOf(lesson)+1} 節／共 ${topic.lessons.length} 節</span>`}<button id="learning-star" aria-pressed="${!!record.starred}" title="加入待複習">${record.starred?'★ 已收藏':'☆ 收藏'}</button></div>`:'';
    // 麵包屑（b43）：第二段是這一課所屬的科，第三段一律是課名，連到課頁；不屬於任何一課（路線讀不到）才退回主題
    const pos=isLesson?this.unitAt(lesson):null;
    const subjectOf=pos?Object.values(LEARNING_SUBJECTS).find(s=>s.id===pos.unit.subject.id)||this.subject:this.subject;
    const third=pos?`<a href="${esc(pos.courseHref)}">${esc(pos.unit.short)}</a>`:isLesson&&topic?`<a href="${this.base}/${topic.id}">${esc(label)}</a>`:`<span aria-current="page">${esc(label)}</span>`;
    return `<div class="study-location-line"><nav class="study-breadcrumb" aria-label="目前位置"><a href="./start.html">首頁</a><span aria-hidden="true">/</span><a href="#${subjectOf.root}/map">${esc(subjectOf.title)}</a>${label?`<span aria-hidden="true">/</span>${third}`:''}</nav>${meta}</div>`;
  }
  tools() { return '<details class="learning-tools-links"><summary>3D 分子工具</summary><a href="#lab/library">糖類反應地圖 ↗</a><a href="#lab/explore">構形與能量 ↗</a><a href="#lab/compare">結構比較 ↗</a><a href="#lab/reaction">葡萄糖變旋 ↗</a><a href="#lab/notebook">3D 實驗筆記 ↗</a></details>'; }
  home() {
    const last = resolveLearningRoute(this.progress.data.lastPath, this.course);
    // b31：從「依章節看全部課程」進來就是章節——標題、搜尋、三科各自的章節與主題；進度與考題在各自的頁面，這裡只留頁尾一行連結
    // b43：三科各一欄，欄裡是課（第一輪的課照學習路線編號，再列第一輪以外的課）；路線讀不到才退回章節與主題
    const unitColumns=Object.values(LEARNING_SUBJECTS).map(subject=>{
      const s=this.routeSource?.model?.subjects?.find(x=>x.id===subject.id);
      if(!s?.units?.length)return '';
      const link=u=>`<li><a href="${esc(u.hash)}"><span>${u.firstRound?`<b class="study-catalog-no">${u.number}</b>`:''}${esc(u.short)}</span><small>${u.size} 個小節</small></a></li>`;
      const first=s.units.filter(u=>u.firstRound),more=s.units.filter(u=>!u.firstRound);
      return `<section class="study-catalog-subject learning-${subject.id}" aria-labelledby="study-catalog-${subject.id}"><h2 id="study-catalog-${subject.id}"><a href="#${subject.root}/map">${subject.title}</a><small>${s.units.length} 課</small></h2><h3>第一輪的課</h3><ul>${first.map(link).join('')}</ul>${more.length?`<h3>第一輪以外的課</h3><ul>${more.map(link).join('')}</ul>`:''}</section>`;
    });
    const columns=unitColumns.every(Boolean)?unitColumns.join(''):Object.values(LEARNING_SUBJECTS).map(subject=>{
      const course=this.courses[subject.id],topics=course?.topics||[];
      const lessonCount=topics.reduce((count,topic)=>count+topic.lessons.length,0);
      const grouped=(subject.groups||[]).map(group=>({title:group.title,topics:group.ids.map(id=>topics.find(t=>t.id===id)).filter(Boolean)})).filter(group=>group.topics.length);
      const placed=new Set(grouped.flatMap(group=>group.topics.map(t=>t.id))),rest=topics.filter(t=>!placed.has(t.id));
      if(rest.length)grouped.push({title:grouped.length?'其他':'',topics:rest});
      const topicLink=t=>`<li><a href="#${subject.root}/${t.id}"><span>${esc(t.title)}</span><small>${t.lessons.length} 個小節</small></a></li>`;
      return `<section class="study-catalog-subject learning-${subject.id}" aria-labelledby="study-catalog-${subject.id}"><h2 id="study-catalog-${subject.id}"><a href="#${subject.root}/map">${subject.title}</a><small>${course?`${lessonCount} 個小節`:'暫時無法載入'}</small></h2>${grouped.map(group=>`${group.title?`<h3>${esc(group.title)}</h3>`:''}<ul>${group.topics.map(topicLink).join('')}</ul>`).join('')}</section>`;
    }).join('');
    return `<div class="study-home study-catalog-home"><header class="learning-heading study-home-head"><h1>全部課程</h1><p>${unitColumns.every(Boolean)?`三科共 ${this.routeSource.model.units.length} 課；一課是一個完整的主題，點課名看它的每一節。`:'三科的小節依章節排；點主題看它的每一節。'}</p></header>
      <form class="study-search" id="study-search-form" role="search"><label class="sr-only" for="study-search">搜尋全部學科的課程</label><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><input id="study-search" type="search" placeholder="搜尋課程" autocomplete="off" maxlength="120" required><button class="button-primary" type="submit">搜尋</button></form>
      ${last.view==='lesson'?`<p class="study-resume" aria-label="最近學習"><span>上次讀到${esc(this.subject.title)}</span><a href="${this.lessonPath(last.topic,last.lesson,last.step)}">繼續學習：${esc(last.lesson.title)} <span aria-hidden="true">→</span></a></p>`:''}
      <div class="study-catalog-grid">${columns}</div>
      ${renderHomeWorkbenches(this.courses)}
      <p class="study-home-foot">寫過幾題、還缺什麼，看<a href="./exam.html#exam/progress">我的進度</a>；每一題的原文和答案，看<a href="./papers.html">歷屆考題</a>。</p>
      </div>`;
  }
  map() {
    const units=this.routeSource?.model?.units;
    return `<header class="learning-heading"><h1>課程</h1>${units?.length?`<p class="study-catalog-lead">三科分成 ${units.length} 課：一課是一個完整的主題，裡面分成幾個小節。每科先列第一輪的課，再列其餘的課。</p>`:''}</header><form class="study-search" id="learning-search-form" role="search"><label class="sr-only" for="learning-search">搜尋課程</label><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><input id="learning-search" type="search" placeholder="搜尋課程" autocomplete="off" maxlength="120" value="${esc(this.query)}"><button type="submit" class="button-primary">搜尋</button></form>
      <fieldset class="study-search-scope" ${this.query.trim()?'':'hidden'}><legend class="sr-only">搜尋範圍</legend>${[{id:'all',title:'全部學科'},...Object.values(LEARNING_SUBJECTS)].map(subject=>`<label><input type="radio" name="search-scope" value="${subject.id}" ${this.searchScope===subject.id?'checked':''}>${subject.title}</label>`).join('')}</fieldset>
      <nav class="study-catalog-tabs" aria-label="瀏覽學科" ${this.query.trim()?'hidden':''}>${Object.values(LEARNING_SUBJECTS).map(s=>`<a href="#${s.root}/map" ${s.id===this.subject.id?'aria-current="page"':''}>${s.title}</a>`).join('')}</nav>
      ${this.query.trim()?'':renderSubjectDirection(this.subject,this.course,this.routeSource?.model)}
      <div id="learning-topic-results">${this.topicResults(this.query)}</div><details class="learning-sources"><summary>內容範圍與課綱依據</summary><p>${esc(this.subject.scope)}</p>${this.sourceList(this.course.sources.filter(s => /syll|course|curricul|ntou|tamu|ljubl|課綱/i.test(s.id + s.title)).map(s => s.id))}</details>`;
  }
  topicResults(query) {
    if(query.trim()){
      const matches=searchLessons(this.courses,query,this.searchScope||'all');
      return `<p class="learning-results-count" role="status">找到 ${matches.length} 個小節${this.searchScope==='all'?' · 全部學科':''}</p>${matches.length?`<div class="learning-unit-list">${matches.map(({subject,topic,lesson})=>this.unitRow(topic,lesson,undefined,subject)).join('')}</div>`:'<div class="learning-empty"><h2>沒有符合的小節</h2><p>調整關鍵字或搜尋範圍。</p><button type="button" id="study-clear-search">清除搜尋</button></div>'}`;
    }
    const catalog=this.unitCatalog(this.subject);
    if(catalog)return catalog;
    return this.subject.groups.map(group=>`<section class="study-topic-group"><h2>${esc(group.title)}</h2><div class="study-topic-tree">${sortByHeat(this.subject.id,group.ids.map(id=>this.course.topics.find(t=>t.id===id)).filter(Boolean)).map(topic=>{const heat=topicHeat(this.subject.id,topic.id);return `<details class="study-topic-branch ${heatClass(heat)}" data-topic="${esc(topic.id)}"><summary><span class="study-topic-name">${esc(topic.title)}</span><span class="study-topic-count">${topic.lessons.length} 個小節</span>${heat?`<span class="study-topic-heat">${esc(heatLabel(heat))}</span>`:''}</summary><div class="study-topic-lessons">${this.sectionsOf(topic).map(section=>`${section.title?`<h3 class="study-topic-section">${esc(section.title)}</h3>`:''}<ol start="${topic.lessons.indexOf(section.lessons[0])+1}">${section.lessons.map(lesson=>`<li><a href="${this.lessonPath(topic,lesson)}"><span>${esc(lesson.title)}</span>${this.progress.data.records[lesson.id]?.starred?'<small>已收藏</small>':'<span aria-hidden="true">→</span>'}</a></li>`).join('')}</ol>`).join('')}<a class="study-topic-overview" href="${this.base}/${topic.id}">主題概覽 →</a></div></details>`;}).join('')}</div></section>`).join('');
  }
  unitRow(topic, lesson, i, subject=this.subject, showQuestion=i===undefined) {
    const record=this.progresses[subject.id]?.data.records[lesson.id];
    const quiz=quizRecordState(subject.id,lesson,this.progresses[subject.id]?.data.records);
    const passed=!quiz.blocked && quiz.record.answer!==undefined && quiz.record.answer===lesson.quiz?.answer;
    const href=subject.id===this.subject.id?this.lessonPath(topic,lesson):makeLessonPath(topic,lesson,'understand',subject.root);
    // 搜尋結果（b43）：小節的上一層顯示它所屬的課（科名 / 課名）；路線讀不到才退回主題
    const unit=i===undefined?this.routeSource?.model?.sectionById?.get(lesson.id)?.unit:null;
    const where=unit?`${esc(unit.subject.name)} / ${esc(unit.short)}`:`${esc(subject.title)} / ${esc(topic.title)}`;
    return `<a class="learning-unit" href="${href}"><span class="learning-index ${passed?'is-passed':''}" ${passed?'aria-label="自測通過"':'aria-hidden="true"'}>${passed?'✓':i!==undefined?String(i+1).padStart(2,'0'):'→'}</span><div>${i===undefined?`<span class="study-result-location">${where}</span>`:''}<h3>${esc(lesson.title)}${record?.starred?'<small class="study-unit-saved">已收藏</small>':''}</h3>${showQuestion?`<p>${esc(lesson.question)}</p>`:''}</div>${arrow}</a>`;
  }
  /** b43 課程目錄的一科：第一輪的課（照學習路線的順序與編號）→ 第一輪以外的課。路線讀不到回傳 ''（退回章節與主題）。 */
  unitCatalog(subject){
    const s=this.routeSource?.model?.subjects?.find(x=>x.id===subject.id);
    if(!s?.units?.length)return '';
    const first=s.units.filter(u=>u.firstRound),more=s.units.filter(u=>!u.firstRound);
    const sections=s.units.reduce((n,u)=>n+u.sections.length,0);
    const card=u=>{const done=unitDoneCount(u,this.doneIn(u.numbered));return `<li><a class="unit-card${u.firstRound?' is-first':''}" href="${esc(u.hash)}" data-unit="${esc(u.id)}">${u.firstRound?`<span class="unit-card-no" aria-label="第 ${u.number} 課">${u.number}</span>`:''}<span class="unit-card-text"><span class="unit-card-name">${esc(u.short)}</span>${u.sub?`<span class="unit-card-sub">${esc(u.sub)}</span>`:''}</span><span class="unit-card-meta">${esc(unitSizeText(u))}${done?`<span class="unit-card-done"> · ✓ 做過自測 ${done} 節</span>`:''}</span></a></li>`;};
    const routeKey={chemistry:'chem',processing:'proc',microbiology:'micro'}[subject.id];
    return `<section class="unit-catalog learning-${subject.id}" aria-label="${esc(s.name)}的課" data-unit-count="${s.units.length}" data-section-count="${sections}">
      <p class="unit-catalog-count">${esc(s.name)} · ${s.units.length} 課 · ${sections} 個小節</p>
      <div class="unit-group is-first"><div class="unit-group-head"><h2>第一輪的課 <small>${first.length} 課</small></h2><a href="./route.html#${routeKey}">照學習路線讀 →</a></div><ol class="unit-cards">${first.map(card).join('')}</ol></div>
      ${subject.id==='microbiology'?`<div class="unit-terms"><div class="unit-group-head"><h2>名詞解釋 <small>固定題型</small></h2><a href="./terms.html">打開名詞解釋集 →</a></div><p>每年一大題、5 個英文名詞，每個寫定義、機制、食品例、易混淆四句。依教科書的章整理，考過的標年份，可能考的另外標出。</p></div>`:''}
      ${more.length?`<div class="unit-group is-more"><div class="unit-group-head"><h2>第一輪以外的課 <small>${more.length} 課</small></h2></div><ol class="unit-cards">${more.map(card).join('')}</ol></div>`:''}
    </section>`;
  }
  /** b50 課頁上的全貌（沒有全貌小節的課）：一句話、導覽圖、幾段主線，每段連到展開它的小節。 */
  unitTour(unit){
    const t=unit.tour;if(!t)return '';
    const panel=it=>it.img?`<span class="step-figure-panel${it.width>460?' is-wide':''}"${it.width>460?' tabindex="0" role="group" aria-label="寬圖（窄螢幕可左右捲動）"':''}><img src="${esc(it.img)}" width="${it.width}" height="${it.height}" style="--pw:${it.width}px" alt="${esc(it.alt||'')}" loading="lazy" decoding="async"></span>`:`<span class="step-figure-arrow" aria-hidden="true"><b>${it.sym?esc(it.sym):'→'}</b>${it.arrow?`<small>${esc(it.arrow)}</small>`:''}</span>`;
    const figure=f=>`<figure class="step-figure"><div class="step-figure-row">${(f.items||[]).map(panel).join('')}</div>${f.caption?`<figcaption>${esc(f.caption)}</figcaption>`:''}</figure>`;
    const link=n=>{const s=unit.numbered[n-1];return s?`<li>${s.hash?`<a href="${esc(s.hash)}">第 ${s.number} 節　${esc(s.name)}</a>`:`第 ${s.number} 節　${esc(s.name)}`}</li>`:'';};
    const m=t.map;
    return `<section class="unit-tour" aria-labelledby="unit-tour-title"><h2 id="unit-tour-title" class="unit-label">先看全貌</h2>${t.lead?`<p class="unit-tour-lead">${esc(t.lead)}</p>`:''}`
      +(m?.img?`<figure class="unit-map"><img src="${esc(m.img)}" width="${m.width}" height="${m.height}" style="--pw:${m.width}px" alt="${esc(m.alt||'')}" decoding="async"><p>數字是節號：每一節把其中一段展開來講。</p></figure>`:'')
      +`<ol class="unit-tour-steps">${t.steps.map(s=>`<li><strong class="unit-tour-step">${esc(s.label)}</strong><p>${esc(s.body)}</p>${(s.figures||[]).map(figure).join('')}<ul class="principle-step-links" aria-label="${esc(s.label)}：展開這一段的小節">${(s.sections||[]).map(link).join('')}</ul></li>`).join('')}</ol></section>`;
  }
  /** b43 課頁（#learn/course/<課 id>）：課名、副標、這一課在講什麼、先看全貌、小節清單（第一輪 → 延伸），各節重點收在最下面（打開才載入課文）。 */
  coursePage(){
    const model=this.routeSource?.model,unit=model?.units?.find(u=>u.id===this.route.id);
    if(!unit)return `${this.topbar('找不到這一課')}<div class="learning-empty"><h1>找不到這一課</h1><p>網址可能打錯了，或課程資料暫時讀不到。</p><a href="${this.base}/map">回到全部課程 →</a></div>`;
    const subject=LEARNING_SUBJECTS[unit.subject.id]||this.subject,done=this.doneIn(unit.sections);
    const doneCount=unitDoneCount(unit,done);
    const item=s=>{
      const meta=[s.kind==='extra'&&s.follows?`<span class="unit-sec-follows">接第 ${s.follows} 節</span>`:'',s.points>0?`<span class="unit-sec-pts">近兩年 ${Math.round(s.points*10)/10} 分</span>`:'',done.has(s.id)?'<span class="unit-sec-done">✓ 做過自測</span>':''].filter(Boolean).join('');
      const plain=s.title&&s.title.startsWith(unit.short+'：')?s.title.slice(unit.short.length+1):s.title,showTitle=plain&&!plain.includes(s.name);
      const inner=`<span class="unit-sec-no">${s.number}</span><span class="unit-sec-text"><span class="unit-sec-name">${esc(s.name)}</span>${showTitle?`<span class="unit-sec-title">${esc(plain)}</span>`:''}</span>${meta?`<span class="unit-sec-meta">${meta}</span>`:''}`;
      return `<li class="unit-sec${done.has(s.id)?' is-done':''}" data-section="${esc(s.id)}">${s.hash?`<a href="${esc(s.hash)}">${inner}</a>`:`<span>${inner}</span>`}</li>`;
    };
    const entry=unit.core.find(s=>!done.has(s.id))||unit.core[0];
    const go=entry?.hash?`<a class="button-primary learning-primary unit-go" href="${esc(entry.hash)}">${unit.sections.length===1?`讀這一課`:entry===unit.core[0]?`從第 1 節讀起：${esc(entry.name)}`:`接著讀第 ${entry.number} 節：${esc(entry.name)}`} →</a>`:'';
    const where=unit.firstRound?`${esc(unit.subject.name)} · 第一輪第 ${unit.number} 課`:`${esc(unit.subject.name)} · 第一輪以外的課`;
    const overview=unit.overview?.hash?`<a class="unit-overview${done.has(unit.overview.id)?' is-done':''}" href="${esc(unit.overview.hash)}"><span class="unit-overview-label">先看全貌</span><span class="unit-overview-title">${esc(unit.overview.title)}</span><span aria-hidden="true">→</span></a>`:'';
    const coreLabel=unit.firstRound?'第一輪的小節':'小節';
    const extras=unit.extras.length?`<section class="unit-extras" aria-labelledby="unit-extras-title"><h2 id="unit-extras-title">延伸小節 <small>${unit.extras.length} 個</small></h2><p class="unit-extras-lead">同一課的其他小節：機制細節、數據判讀與應用。標「接第 n 節」的，接在那一節後面讀。</p><ol class="unit-sec-list is-extra">${unit.extras.map(item).join('')}</ol></section>`:'';
    const note=NOTE_UNITS[unit.id],noteLink=note?`<a class="unit-note-link" href="./note.html#${esc(note[0])}">讀這一課的考前筆記 →</a>`:'';
    const routeLink=unit.firstRound&&unit.line?`<a class="unit-route-link" href="./route.html#${esc(unit.line.id)}">在學習路線上看這一課 →</a>`:'';
    return `<div class="study-location-line"><nav class="study-breadcrumb" aria-label="目前位置"><a href="./start.html">首頁</a><span aria-hidden="true">/</span><a href="#${subject.root}/map">${esc(subject.title)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(unit.short)}</span></nav></div>
      <header class="learning-heading unit-head" data-unit="${esc(unit.id)}"><p class="unit-where">${where}</p><h1>${esc(unit.short)}</h1>${unit.sub?`<p class="unit-sub">${esc(unit.sub)}</p>`:''}</header>
      ${unit.principle?`<section class="unit-about" aria-label="這一課在講什麼"><h2 class="unit-label">這一課在講什麼</h2><p>${esc(unit.principle)}</p></section>`:''}
      ${overview}${this.unitTour(unit)}
      <div class="unit-actions">${go}${noteLink}${routeLink}</div>
      <section class="unit-core" aria-labelledby="unit-core-title"><h2 id="unit-core-title">${coreLabel} <small>${unit.core.length} 個${doneCount?` · 做過自測 ${doneCount} 節`:''}</small></h2><ol class="unit-sec-list">${unit.core.map(item).join('')}</ol></section>
      ${extras}
      ${unit.sections.length>1?`<details class="unit-keypoints" id="unit-keypoints"><summary>各節重點一次看完</summary><div class="unit-keypoints-body" data-unit-keypoints="${esc(unit.id)}"><p class="learning-small" role="status">打開後載入…</p></div></details>`:''}
      <a class="learning-back" href="#${subject.root}/map">← 回全部課程</a>`;
  }
  /** 課頁「各節重點」：打開時才載入這一課用到的主題課文（只抓這幾個主題，不載整科）。 */
  bindUnitKeypoints(){
    const box=this.root.querySelector?.('#unit-keypoints'),body=box?.querySelector?.('[data-unit-keypoints]');
    if(!box||!body)return;
    const unit=this.routeSource?.model?.units?.find(u=>u.id===body.dataset.unitKeypoints);
    if(!unit)return;
    const ROOT_SUBJECT=Object.fromEntries(Object.values(LEARNING_SUBJECTS).map(s=>[s.root,s.id]));
    const refs=unit.sections.map(s=>{const m=/^#([a-z]+)\/([a-z0-9-]+)\/([a-z0-9-]+)\//.exec(s.hash||'');return m?{s,subjectId:ROOT_SUBJECT[m[1]],topicId:m[2],lessonId:m[3]}:null;}).filter(r=>r&&r.subjectId);
    const epoch=this.renderEpoch;
    const draw=()=>{
      const rows=refs.map(({s,subjectId,topicId,lessonId})=>{const topic=this.courses[subjectId]?.topics?.find(t=>t.id===topicId),lesson=topic?.lessons?.find(l=>l.id===lessonId);return lesson&&Array.isArray(lesson.explanation)?{s,lesson}:null;}).filter(Boolean);
      body.innerHTML=`<p class="study-principles-hint">每一節的重點；點「說明」進入那一節。</p><ol class="study-principles">${rows.map(({s,lesson})=>`<li class="study-principle"><span class="study-principle-index" aria-hidden="true">${s.kind==='overview'?'全貌':String(s.number).padStart(2,'0')}</span><div><p class="study-principle-text">${esc(principleFor(lesson))}</p><p class="study-principle-source">${esc(lesson.title)}${s.kind==='extra'?' · 延伸':''}</p>${lesson.equation?`<p class="study-principle-formula">${esc(lesson.equation.text)}</p>`:''}</div><a class="study-principle-open" href="${esc(s.hash)}" aria-label="${esc(lesson.title)}：原理說明">說明 <span aria-hidden="true">→</span></a></li>`).join('')}</ol>`;
    };
    let started=false;
    box.ontoggle=()=>{
      if(!box.open||started)return;started=true;
      const bySubject=new Map();for(const r of refs){if(!bySubject.has(r.subjectId))bySubject.set(r.subjectId,new Set());bySubject.get(r.subjectId).add(r.topicId);}
      const missing=this.loader?[...bySubject].map(([subjectId,ids])=>({subjectId,topicIds:unloadedTopicIds(this.courses[subjectId],[...ids])})).filter(x=>x.topicIds.length&&this.courses[x.subjectId]):[];
      if(!missing.length){draw();return;}
      body.innerHTML='<p class="learning-small" role="status" aria-busy="true">各節重點載入中…</p>';
      this.loader.ensure(missing,this.courses).then(()=>{if(this.renderEpoch===epoch)draw();},()=>{if(this.renderEpoch!==epoch)return;started=false;body.innerHTML='<p class="learning-small" role="status">各節重點暫時無法載入；收起再打開可以重試。</p>';});
    };
  }
  topic() {
    const {topic}=this.route;
    const passed=topic.lessons.filter(l=>{const q=quizRecordState(this.subject.id,l,this.progress.data.records);return !q.blocked && q.record.answer!==undefined && q.record.answer===l.quiz?.answer;}).length;
    // b43：舊的主題網址照常開；頁首多一行「這些小節分屬哪幾課」，連到課頁（全站導覽以課為準）
    const byId=this.routeSource?.model?.sectionById,units=[];
    for(const l of topic.lessons){const u=byId?.get(l.id)?.unit;if(u&&!units.includes(u))units.push(u);}
    const unitLine=units.length?`<p class="topic-units">這裡的小節分屬 ${units.length} 課：${units.map(u=>`<a href="${esc(u.hash)}">${esc(u.short)}</a>`).join('<span aria-hidden="true"> · </span>')}</p>`:'';
    return `${this.topbar(topic.title)}<header class="learning-heading"><h1>${esc(topic.title)}</h1><p>${esc(topic.summary)}</p>${unitLine}</header>${renderTopicStart({subject:this.subject,topic,courses:this.courses})}<div class="learning-topic-progress"><span>${passed} / ${topic.lessons.length} 個小節自測通過</span><div><i style="width:${passed/topic.lessons.length*100}%"></i></div></div><div class="study-view-tabs" role="tablist" aria-label="主題瀏覽方式"><button type="button" role="tab" id="study-tab-principles" aria-controls="study-topic-principles" aria-selected="true" data-topic-view="principles">各節重點</button><button type="button" role="tab" id="study-tab-units" aria-controls="study-topic-unitview" aria-selected="false" data-topic-view="units" tabindex="-1">課程列表</button></div><section id="study-topic-principles" role="tabpanel" aria-labelledby="study-tab-principles" class="study-principles"><p class="study-principles-hint">每一節的重點一次看完；點「說明」進入那一節。</p>${this.sectionsOf(topic).map(section=>(section.title?`<h3 class="study-principle-section">${esc(section.title)}</h3>`:'')+`<ol start="${topic.lessons.indexOf(section.lessons[0])+1}">${section.lessons.map(lesson=>{const i=topic.lessons.indexOf(lesson);return `<li class="study-principle"><span class="study-principle-index" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><div><p class="study-principle-text">${esc(principleFor(lesson))}</p><p class="study-principle-source">${esc(lesson.title)}</p>${lesson.equation?`<p class="study-principle-formula">${esc(lesson.equation.text)}</p>`:''}</div><a class="study-principle-open" href="${this.lessonPath(topic,lesson,'understand')}" aria-label="${esc(lesson.title)}：原理說明">說明 <span aria-hidden="true">→</span></a></li>`;}).join('')}</ol>`).join('')}</section><section id="study-topic-unitview" role="tabpanel" aria-labelledby="study-tab-units" hidden><label class="study-topic-search" for="study-topic-search"><span>搜尋這個主題的小節</span><input id="study-topic-search" type="search" placeholder="輸入課名或關鍵字" maxlength="120"></label><div id="study-topic-units" class="learning-unit-list">${this.sectionedUnits(topic)}</div></section><a class="learning-back" href="${this.base}/map">← 回全部課程</a>`;
  }
  retentionSizeEntry(lesson) {
    if(this.subject.id!=='chemistry')return '';
    const branch=lesson.id==='vitamin-true-retention'?'retention':lesson.id==='colloid-size-distribution'?'size':null;if(!branch)return '';
    const label=branch==='retention'?'先選可比資料，再判總量、分母與來源':'先選量測基準，再推界面與可比範圍';
    return '<details id="retention-size-'+branch+'-details" class="learning-example-more foundation-entry"><summary>'+label+'</summary><p>先依問題選資料並寫下獨立推導，再自行開啟提示核對。診斷、示範、提示暴露與作答修訂分開保留；原觀察、模型與自測也可接續使用。儲存的是推理紀錄，不代表已精熟。</p><div id="retention-size-'+branch+'-lab"></div></details>';
  }
  lightTemperatureEntry(lesson) {
    if(this.subject.id!=='chemistry')return '';
    const branch=lesson.id==='vitamin-light'?'light':lesson.id==='processing-temperature'?'temperature':null;if(!branch)return '';
    const label=branch==='light'?'從光量與反應對象，寫出有條件的結論':'從速率常數到完整熱史，再判斷能推出什麼';
    return '<details id="light-temperature-'+branch+'-details" class="learning-example-more foundation-entry"><summary>'+label+'</summary><p>基礎已熟可跳診斷。先用給定記錄作正面計算與比較，再獨立寫條件改變後的短答；示範、提示與結構核對的曝光分開記錄。原觀察、模型與基本自測保留，有限欄位不代替短申論。</p><div id="light-temperature-'+branch+'-lab"></div></details>';
  }
  microFoundationEntry(lesson) {
    if(this.subject.id!=='microbiology')return '';
    const branch=lesson.id==='micro-spores'?'d-value':lesson.id==='micro-growth-cycle'?'cfu':null;if(!branch)return '';
    const label=branch==='d-value'?'先分存活模型的log尺度與適用條件':'先核CFU單位、原樣品分母與未檢出';
    return '<details id="micro-foundation-'+branch+'-details" class="learning-example-more foundation-entry"><summary>'+label+'</summary><p>已有基礎可跳診斷，直接做條件不同的資料判讀。必要時只補具名段落；示範、首次判斷、檢核與修訂分開。有限選項不代替短申論；原觀察與自測保留。</p><div id="micro-foundation-'+branch+'-lab"></div></details>';
  }
  processPrerequisiteEntry(lesson) {
    if(this.subject.id!=='processing')return '';
    const branch=lesson.id==='proc-vacuum-evaporation'?'evaporation':lesson.id==='proc-freeze-drying'?'freeze-drying':null;if(!branch)return '';
    const label=branch==='evaporation'?'先分液體、壓力與汽化所需的熱':'先分冰、殘留水與水蒸氣移除';
    return '<details id="process-prerequisite-'+branch+'-details" class="learning-example-more foundation-entry"><summary>'+label+'</summary><p>已懂可跳診斷，直接用不同條件的記錄作推論。補救只到具名原課段落，原答與修訂分開；示範另列，有限選項不代替短申論自評。原觀察例與自測保留。</p><div id="process-prerequisite-'+branch+'-lab"></div></details>';
  }
  proteinFunctionEntry(lesson) {
    if(this.subject.id!=='chemistry'||lesson.id!=='protein-hydrolysis')return '';
    return '<details id="protein-function-details" class="learning-example-more foundation-entry"><summary>先辨切割，再依條件權衡功能</summary><p>基礎已熟可跳過診斷。由示範短答走到條件不同的遷移；有限選項與自由文推理分開核對。初答、當時回饋與修訂保留，摘要附加本課筆記。下方原例與結構自測保留。</p><div id="protein-function-lab"></div></details>';
  }
  foundationReturn(target,index=null) {
    const r=this.foundationRemedy;if(!r||r.target!==target||(target==='explanation'&&r.index!==index))return '';
    if(r.kind==='thermal-return')return '<p class="foundation-remedy-return">'+renderThermalRemedyReturnLink(r)+'</p>';
    const destination=r.token==='juice-mass-basis'?'回果汁濃縮專題':r.token==='fermentation-cfu'?'回發酵專題整合練習':'回原題診斷';
    return `<p class="foundation-remedy-return"><a href="${esc(r.returnHref)}">讀完這一段，${destination} →</a></p>`;
  }
  foundationEntry(lesson) {
    if(this.subject.id!=='chemistry')return '';
    const kind=lesson.id==='carb-hfcs-process'?'hfcs':lesson.id==='lipid-unsaponifiable-fraction'?'unsapon':null;
    if(!kind)return '';
    const label=kind==='hfcs'?'先備診斷：從鍵、還原端到異構酶入口':'先備診斷：從酯兩端到操作分段';
    return `<details id="foundation-${kind}-details" class="learning-example-more foundation-entry"><summary>${label}</summary><p>已有基礎可直接跳到原工作台；要檢查理解，先答局部診斷，再做條件不同的遷移。錯答可補讀指定段落後回來，首次回答與修訂分開保留。</p><div id="foundation-${kind}-lab"></div></details>`;
  }
  principle(lesson) {
    const m=lesson.misconception;
    // 總覽課：flow[i] 對應 explanation[i]（該段以「label：」開頭），每段後面列出該步的細節課
    const flow=Array.isArray(lesson.flow)&&lesson.flow.length===lesson.explanation.length?lesson.flow:null;
    const sectionNo=id=>{const sec=this.routeSource?.model?.sectionById?.get(id);return sec?sec.unit.numbered.indexOf(sec)+1:0;};
    const lessonLink=id=>{const hit=allLessons(this.course).find(x=>x.lesson.id===id);if(!hit)return '';const sec=this.routeSource?.model?.sectionById?.get(id),no=sectionNo(id),home=this.routeSource?.model?.sectionById?.get(lesson.id)?.unit,other=sec&&home&&sec.unit!==home?`「${esc(String(sec.unit.title||'').split('：')[0])}」課`:'';return `<li><a href="${this.lessonPath(hit.topic,hit.lesson)}">${no>0?`${other}第 ${no} 節　${esc(sec.name)}`:esc(hit.lesson.title)}</a></li>`;};
    // 總覽每一段的連結：這一段對應的小節（lessons）加上同一課、但放在別的主題裡的小節（also），照節號排
    const stepLinks=s=>[...s.lessons,...(Array.isArray(s.also)?s.also:[])].map((id,i)=>({id,i,no:sectionNo(id)||999})).sort((a,b)=>a.no-b.no||a.i-b.i).map(x=>lessonLink(x.id)).join('');
    // 內容課的步驟（沒有 lessons）：標題一行、這一步的原理一行、再接這一題怎麼用
    const stepFigure=f=>`<figure class="step-figure">${f.title?`<p class="step-figure-title">${esc(f.title)}</p>`:''}<div class="step-figure-row">${f.items.map(it=>it.img?`<span class="step-figure-panel${it.width>460?' is-wide':''}"${it.width>460?' tabindex="0" role="group" aria-label="寬圖（窄螢幕可左右捲動）"':''}><img src="${esc(it.img)}" width="${it.width}" height="${it.height}" style="--pw:${it.width}px" alt="${esc(it.alt||'')}" loading="lazy" decoding="async"></span>`:`<span class="step-figure-arrow" aria-hidden="true"><b>${it.sym?esc(it.sym):'→'}</b>${it.arrow?`<small>${esc(it.arrow)}</small>`:''}</span>`).join('')}</div>${f.caption?`<figcaption>${esc(f.caption)}</figcaption>`:''}</figure>`;
    const figuresFor=i=>(Array.isArray(lesson.figures)?lesson.figures:[]).filter(f=>f.step===i).map(stepFigure).join('');
    const stepParagraph=(s,body,i)=>`<strong class="principle-step-label principle-step-title">${esc(s.label)}</strong>${s.rule?`<span class="principle-step-rule"><b>原理</b>${esc(s.rule)}</span>`:''}${figuresFor(i)}<span class="principle-step-body">${esc(body)}</span>`;
    const paragraph=(p,i)=>{const s=flow?.[i];if(!s||!p.startsWith(s.label+'：'))return esc(p);if(!Array.isArray(s.lessons))return stepParagraph(s,p.slice(s.label.length+1),i);return `<strong class="principle-step-label">${esc(s.label)}</strong>：${esc(p.slice(s.label.length+1))}<ul class="principle-step-links" aria-label="${esc(s.label)}：細節">${stepLinks(s)}</ul>`;};
    // 課文表格（b25）：tables[].step 指到第幾步（0 起算），表格接在那一步的課文後面。
    // 儲存格：字串、{text, sub?, mark?}（mark＝這一類和別類分開的地方）或 {img, alt, caption?}。
    const tableCell=c=>{if(typeof c==='string')return esc(c);if(c?.img)return `<img src="${esc(c.img)}" alt="${esc(c.alt||'')}" loading="lazy" decoding="async">${c.caption?`<span class="lesson-table-caption">${esc(c.caption)}</span>`:''}`;return `${esc(c?.text??'')}${c?.sub?`<span class="lesson-table-sub">${esc(c.sub)}</span>`:''}`;};
    const tableClass=c=>[c?.img?'has-image':'',c?.mark?'is-key':''].filter(Boolean).join(' ');
    const lessonTable=t=>`<figure class="lesson-table${t.rows.some(r=>r.some(c=>c?.img))?' lesson-table-visual':''}"><figcaption>${esc(t.title)}</figcaption><div class="lesson-table-scroll" tabindex="0" role="group" aria-label="表格：${esc(t.title)}（窄螢幕可左右捲動）"><table><thead><tr>${t.columns.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r=>`<tr>${r.map((c,j)=>{const cls=tableClass(c);return j===0?`<th scope="row"${cls?` class="${cls}"`:''}>${tableCell(c)}</th>`:`<td data-label="${esc(t.columns[j]||'')}"${cls?` class="${cls}"`:''}>${tableCell(c)}</td>`;}).join('')}</tr>`).join('')}</tbody></table></div>${t.note?`<p class="lesson-table-note">${esc(t.note)}</p>`:''}</figure>`;
    const tablesFor=i=>(Array.isArray(lesson.tables)?lesson.tables:[]).filter(t=>t.step===i).map(t=>t.rows.length*t.columns.length>=40&&!t.rows.some(r=>r.some(c=>c?.img))?`<details class="lesson-table-fold"><summary>總表：${esc(t.title)}（${t.rows.length} 列）</summary>${lessonTable(t)}</details>`:lessonTable(t)).join('');
    const focus=Array.isArray(lesson.examFocus)?lesson.examFocus:[],terms=Array.isArray(lesson.terms)?lesson.terms:[],limits=Array.isArray(lesson.limits)?lesson.limits:[];
    const steps=flow&&!lesson.overviewOf?.length;
    const lead=focus.length||terms.length;
    // 答案卷上寫這幾句（b48）；b62 起順序為 考題 → 名詞 → 圖與步驟 → 參考答案（收合、依小題分組）
    const answer=Array.isArray(lesson.examAnswer)?lesson.examAnswer:[];
    const termsBlock=terms.length?`<section class="principle-terms" aria-labelledby="principle-terms-title"><details class="principle-terms-fold"><summary><h2 id="principle-terms-title" class="principle-label">這一節用到的名詞</h2><span class="principle-terms-names">${terms.map(t=>esc(t.term.replace(/（.*$/,''))).join('、')}</span></summary><dl class="principle-term-list">${terms.map(t=>`<div><dt>${esc(t.term)}</dt><dd>${esc(t.text)}</dd></div>`).join('')}</dl></details></section>`:'';
    const readingBlock=f=>!f.reading?.length?'':answer.length?`<details class="principle-exam-reading-fold"><summary>題目在問什麼</summary><ul class="principle-exam-reading">${f.reading.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></details>`:`<p class="principle-exam-reading-title">題目在問什麼</p><ul class="principle-exam-reading">${f.reading.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>`;
    // b62：參考答案放在步驟之後、預設收合，依「(1)(2)…」分成小題，先讀懂再對答案
    const mark=/^\s*[（(]\s*(\d+)\s*[)）]\s*/,groups=[];
    for(const a of answer){const k=a.match(mark);if((k&&k[1]!==groups[groups.length-1]?.n)||!groups.length)groups.push({n:k?k[1]:'',items:[]});groups[groups.length-1].items.push(k?a.replace(mark,''):a);}
    const answerList=g=>`<ol class="principle-answer-list">${g.items.map(a=>`<li>${esc(a)}</li>`).join('')}</ol>`;
    const answerBody=groups.length>1||groups[0]?.n?groups.map(g=>`<div class="principle-answer-group"><p class="principle-answer-part">${g.n?`第（${esc(g.n)}）小題`:'先寫'}<span>${g.items.length} 句</span></p>${answerList(g)}</div>`).join(''):answerList(groups[0]||{items:[]});
    const coreBlock=answer.length?`<details class="principle-core principle-answer principle-answer-fold"><summary><h2 id="principle-core-title" class="principle-label">參考答案：答案卷上寫這幾句</h2><span class="principle-answer-hint">${groups.filter(g=>g.n).length>1?`${groups.filter(g=>g.n).length} 個小題，共 ${answer.length} 句；`:`共 ${answer.length} 句；`}先讀完上面的步驟、自己答一遍，再打開對照</span></summary>${answerBody}</details>`:`<section class="principle-core" aria-labelledby="principle-core-title"><h2 id="principle-core-title" class="principle-label${lead?'':' sr-only'}">${lead?'整條路線，一句話':'重點'}</h2><p class="learning-takeaway">${esc(principleFor(lesson))}</p></section>`;
    // b63：小節自己的題目（lesson.question）。題後標「N 學年」的就是歷屆考題；沒有 examFocus，或題目涵蓋的考題比 examFocus 多時，整題照 lesson.question 列出，參考答案的小題才對得上
    const pastYears=(lesson.question||'').match(/\d{3}\s*學年/g)||[];
    const ownQuestion=answer.length&&lesson.question&&(!focus.length||pastYears.length>focus.length);
    const questionBlock=ownQuestion?`<section class="principle-exam${pastYears.length?'':' principle-exam-drill'}" aria-labelledby="principle-exam-title"><h2 id="principle-exam-title" class="principle-label">${pastYears.length?'這一節要回答的考題':'這一節要會答的題目'}</h2><blockquote class="principle-exam-text">${lesson.question.split(/(?=[（(]\d+[)）])/).map(q=>`<p>${esc(q.trim())}</p>`).join('')}<footer>${pastYears.length?'歷屆考題，學年標在各小題後面':'依這一節的考點擬的題目，不是歷屆原題'}</footer></blockquote>${focus.map(f=>!f.reading?.length?'':`<details class="principle-exam-reading-fold"><summary>題目在問什麼：${esc(f.label)}</summary><ul class="principle-exam-reading">${f.reading.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></details>`).join('')}</section>`:'';
    // 導覽圖（b49）：整課的反應鏈上標出各節，自己這一節塗色；總覽放在全貌圖後面
    const um=lesson.unitMap,unitMap=um?`<figure class="unit-map"><figcaption>${lesson.overviewOf?.length?'全貌和各節的對應':'這一節在整課的哪裡'}</figcaption><img src="${esc(um.img)}" width="${um.width}" height="${um.height}" style="--pw:${um.width}px" alt="${esc(um.alt||'')}" decoding="async">${um.caption?`<p>${esc(um.caption)}</p>`:''}</figure>`:'';
    return `<article class="learning-understand principle-page${steps?' principle-steps':flow?' principle-overview':''}${answer.length?' has-exam-answer':''}">`
      +(lesson.overviewOf?.length?'':unitMap)
      +(ownQuestion?questionBlock:focus.length?`<section class="principle-exam" aria-labelledby="principle-exam-title"><h2 id="principle-exam-title" class="principle-label">這一節要回答的考題</h2>${focus.map(f=>`<blockquote class="principle-exam-text"><p>${esc(f.text)}</p><footer>${esc(f.label)}</footer></blockquote>${readingBlock(f)}`).join('')}</section>`:'')
      +(answer.length?termsBlock:termsBlock+coreBlock)
         +(LESSON_FIGURES[lesson.id]&&(!lesson.figures||lesson.overviewOf?.length)?(f=>`<figure class="principle-figure"><div class="principle-figure-frame" tabindex="0" role="group" aria-label="示意圖（窄螢幕可左右捲動）"><img src="figures/${f.file}" width="${f.width}" height="${f.height}" alt="${esc(f.alt)}" loading="lazy" decoding="async"></div><p class="principle-figure-hint" aria-hidden="true">← 左右滑動看完整圖 →</p><figcaption>${esc(f.caption)}</figcaption></figure>`)(LESSON_FIGURES[lesson.id])+(lesson.overviewOf?.length?unitMap:''):flow&&(!lesson.figures||lesson.overviewOf?.length)?`<ol class="principle-flow" aria-label="${steps?`這一節分成 ${flow.length} 步`:`這個主題分成 ${flow.length} 個部分`}">${flow.map(s=>`<li>${esc(s.label)}</li>`).join('')}</ol>`:'')
      +(lesson.overviewOf?.length&&!LESSON_FIGURES[lesson.id]?unitMap:'')
      +`<section class="principle-points" aria-labelledby="principle-points-title"><h2 id="principle-points-title" class="principle-label">${steps?'一步一步講':'說明'}</h2><ol class="learning-prose principle-list">${lesson.explanation.map((p,i) => `${steps&&flow[i]?.extra&&!flow[i-1]?.extra?'<li class="principle-extra-divider"><span>補充</span></li>':''}<li data-foundation-paragraph="${i}">${paragraph(p,i)}${steps&&flow[i]&&p.startsWith(flow[i].label+'：')&&!Array.isArray(flow[i].lessons)?'':figuresFor(i)}${tablesFor(i)}${this.foundationReturn('explanation',i)}</li>`).join('')}</ol></section>`
      +(answer.length?coreBlock:'')
      +(lesson.equation?(answer.length?`<details class="principle-limits principle-formula-fold"><summary>公式與適用條件</summary>${this.equation(lesson)}</details>`:`<section class="principle-formula" aria-labelledby="principle-formula-title"><h2 id="principle-formula-title" class="principle-label">公式</h2>${this.equation(lesson)}</section>`):'')
      +(m?`<section class="principle-pitfall" aria-labelledby="principle-pitfall-title"><h2 id="principle-pitfall-title" class="principle-label">常見誤解</h2><div class="principle-pitfall-pair"><p class="pitfall-claim"><span aria-hidden="true">✗</span>${esc(m.claim)}</p><p class="pitfall-fix"><span aria-hidden="true">✓</span>${esc(m.correction)}</p></div></section>`:'')
      +(limits.length?`<details class="principle-limits"><summary>這一節簡化了什麼</summary><ul>${limits.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`:'')
      +(lesson.overviewOf?.length&&!flow?`<section class="principle-next" aria-labelledby="principle-next-title"><h2 id="principle-next-title" class="principle-label">接著讀</h2><ol class="principle-next-list">${lesson.overviewOf.map(id=>allLessons(this.course).find(x=>x.lesson.id===id)).filter(Boolean).map(({topic:t,lesson:l})=>`<li><a href="${this.lessonPath(t,l)}">${esc(l.title)}</a></li>`).join('')}</ol></section>`:'')
      +`</article>`;
  }
  equation(lesson) {
    if (!lesson.equation) return ''; // 沒有公式的小節（b63：有些小節的公式欄已拿掉）
    return `<figure class="learning-equation" data-foundation-equation><figcaption>${esc(lesson.equation.label)}</figcaption><p>${esc(lesson.equation.text)}</p><small>${esc(lesson.equation.note)}</small>${this.foundationReturn('equation')}</figure>`;
  }
  lesson() {
    const {topic, lesson, step} = this.route;
    const index = topic.lessons.indexOf(lesson);
    const current = LESSON_STEPS.indexOf(step);
    const record = this.progress.data.records[lesson.id] || {};
    if(this.isFocusedCarb(lesson))return this.carbLesson(topic,lesson,step,record);
    const noteDraft=learningNoteDraft(this.progress,lesson.id,{check:true});
    this.noteBase=noteDraft?.baseNote??record.note??'';
    return `${this.topbar(topic.title)}${this.pathContext?renderPathBanner(this.pathContext,this.pathPositions?.error):''}${this.invalidPathContext?'<p class="path-storage-warning">這一節不在這個專題裡，已開啟一般課程。<a href="#paths">看跨科專題 →</a></p>':''}
    ${this.lessonHead(lesson)}
    <nav class="learning-steps" aria-label="本題學習步驟">${LESSON_STEPS.map((s,i) => `<a href="${this.lessonPath(topic,lesson,s)}" ${s === step?'aria-current="step"':''}><span>${i+1}</span>${stepName(lesson,i)}</a>`).join('')}</nav>
    <div id="${this.notePendingId(lesson)}" class="learning-storage-status" ${noteDraft?'':'hidden'}>${this.notePending(topic,lesson)}</div>
    <div class="learning-lesson-content">${current === 0 ? (renderThermalRemedyReturnPrompt(this.foundationRemedy)||renderFoundationRemedyPrompt(this.foundationRemedy)||renderProteinFunctionRemedyPrompt(this.foundationRemedy)||renderProcessPrerequisiteRemedyPrompt(this.foundationRemedy)||renderMicroFoundationRemedyPrompt(this.foundationRemedy)||renderLightTemperatureRemedyPrompt(this.foundationRemedy)||renderRetentionSizeRemedyPrompt(this.foundationRemedy))+(this.foundationRemedy?'<p class="learning-small" role="status" data-foundation-remedy-status></p>':'')+this.principle(lesson)+(lesson.examFocus?'':renderAromaLearningFlow(lesson.id,'understand')+renderPigmentLearningFlow(lesson.id,'understand')+renderFoundationLearningFlow(lesson.id,'understand')+renderProteinFunctionFlow(lesson.id,'understand')+renderProcessPrerequisiteFlow(lesson.id,'understand')+renderMicroFoundationFlow(lesson.id,'understand')+renderLightTemperatureFlow(lesson.id,'understand')+renderRetentionSizeFlow(lesson.id,'understand')) : current === 1 ? renderAromaLearningFlow(lesson.id,'observe')+renderPigmentLearningFlow(lesson.id,'observe')+renderFoundationLearningFlow(lesson.id,'observe')+renderProteinFunctionFlow(lesson.id,'observe')+renderProcessPrerequisiteFlow(lesson.id,'observe')+renderMicroFoundationFlow(lesson.id,'observe')+renderLightTemperatureFlow(lesson.id,'observe')+renderRetentionSizeFlow(lesson.id,'observe')+this.retentionSizeEntry(lesson)+this.lightTemperatureEntry(lesson)+this.microFoundationEntry(lesson)+this.observation(lesson) : (lesson.examFocus?'':renderAromaLearningFlow(lesson.id,'check')+renderPigmentLearningFlow(lesson.id,'check')+renderFoundationLearningFlow(lesson.id,'check')+renderProteinFunctionFlow(lesson.id,'check')+renderProcessPrerequisiteFlow(lesson.id,'check')+renderMicroFoundationFlow(lesson.id,'check')+renderLightTemperatureFlow(lesson.id,'check')+renderRetentionSizeFlow(lesson.id,'check'))+this.check(lesson,record)}</div>
    <div class="learning-lesson-footer"><span id="learning-storage-status" role="status">${esc(noteDraft?'這一節的筆記尚未保存；未保存筆記不包含在匯出，重新整理或關頁前請先複製。':this.noteExportMessage()||this.progress.error || '')}</span>${current === 0 ? `<a class="button-primary learning-primary" href="${this.lessonPath(topic,lesson,'observe')}">下一步：${stepName(lesson,1)} →</a>` : current === 1 ? `<a class="button-primary learning-primary" href="${this.lessonPath(topic,lesson,'check')}">下一步：做練習題 →</a>` : ''}</div>
    ${this.connections(lesson)}<details class="learning-sources"><summary>來源與延伸閱讀</summary>${this.sourceList(lesson.sourceIds)}${this.examReferences(lesson)}${lesson.related?.length ? `<div class="learning-related">${lesson.related.map(id => allLessons(this.course).find(x => x.lesson.id === id)).filter(Boolean).map(({topic:t,lesson:l}) => `<a href="${this.lessonPath(t,l)}">${esc(l.title)} ↗</a>`).join('')}</div>` : ''}</details>`;
  }
  isFocusedCarb(lesson=this.route?.lesson) {
    return this.subject.id==='chemistry'&&this.route?.view==='lesson'&&this.route.lesson?.id===CARB_FOCUS_ID&&lesson?.id===CARB_FOCUS_ID;
  }
  isLactoseNote(lesson=this.route?.lesson) {
    return this.subject.id==='chemistry'&&this.route?.view==='lesson'&&this.route.lesson?.id===LACTOSE_SITE_LESSON_ID&&lesson?.id===LACTOSE_SITE_LESSON_ID;
  }
  notePendingId(lesson){return lesson.id===LACTOSE_SITE_LESSON_ID&&this.subject.id==='chemistry'?'learning-lactose-note-pending':'learning-note-pending';}
  noteReturnId(lesson){return lesson.id===LACTOSE_SITE_LESSON_ID&&this.subject.id==='chemistry'?'learning-lactose-note-return':'learning-note-return';}
  notePending(topic,lesson){
    const draft=learningNoteDraft(this.progress,lesson.id);
    return draft?`<p>${esc(learningNoteMessage(draft,this.progress))} <a id="${this.noteReturnId(lesson)}" href="${esc(this.lessonPath(topic,lesson,'check'))}" data-note-return="${esc(lesson.id)}">回到筆記，複製或重試 →</a></p>`:'';
  }
  lessonNote(lesson,record){
    const draft=learningNoteDraft(this.progress,lesson.id,{check:true}),note=draft?draft.note:record.note||'';
    this.noteBase=draft?.baseNote??record.note??'';
    const status=learningNoteStatus(this.progress,lesson.id,note),lactose=this.isLactoseNote(lesson);
    return `<details class="learning-fieldnote${lactose?' learning-lactose-note':''}" id="${lactose?'learning-lactose-note':'learning-lesson-note'}" ${draft||record.note?'open':''}><summary>學習筆記</summary><label${lactose?'':' class="sr-only"'} for="learning-note">本題學習筆記</label><textarea id="learning-note" maxlength="10000" rows="${lactose?4:3}" aria-describedby="learning-note-status" placeholder="筆記內容">\n${esc(note)}</textarea><div class="learning-carb-note-status"><span id="learning-note-status" role="status" aria-live="off">${esc(status)}</span><button id="learning-note-retry" type="button" style="min-height:44px" ${draft?'':'hidden'} ${draft?.conflict?'disabled':''}>重試保存筆記</button></div><div id="learning-note-conflict" ${draft?.conflict?'':'hidden'}><p>兩份筆記不同，已停止本頁重試；請先分別複製，重新載入後再比較。</p><label for="learning-note-remote">偵測衝突時，另一頁已保存的筆記</label><textarea id="learning-note-remote" rows="3" readonly>\n${esc(draft?.remoteNote||'')}</textarea></div></details>`;
  }
  updateLessonNoteStatus(saved,id=this.route?.lesson?.id,{explicit=false}={}){
    const draft=learningNoteDraft(this.progress,id),$=s=>this.root.querySelector(s);
    // The subject can have drafts in other lessons; repaint only this lesson.
    if(this.route?.view==='lesson'&&this.route.lesson?.id===id&&!this.isFocusedCarb()){
      const status=$('#learning-note-status'),message=saved===true?'已保存在此瀏覽器':learningNoteMessage(draft,this.progress);
      if(status){status.setAttribute?.('aria-live',explicit?'polite':'off');if(status.textContent!==message)status.textContent=message;}
      const field=$('#learning-note'),note=draft?draft.note:this.progress.data.records[id]?.note||'';
      if(field&&field.value!==note)field.value=note;
      const retry=$('#learning-note-retry');if(retry){retry.hidden=!draft;retry.disabled=!!draft?.conflict;}
      const conflict=$('#learning-note-conflict');if(conflict)conflict.hidden=!draft?.conflict;
      const remote=$('#learning-note-remote');if(remote)remote.value=draft?.remoteNote||'';
      const pending=$('#'+this.notePendingId(this.route.lesson));if(pending){pending.hidden=!draft;pending.innerHTML=this.notePending(this.route.topic,this.route.lesson);this.bindNoteReturn();}
      if(saved===true)this.noteBase=note;
    }
    this.storageStatus();return saved;
  }
  bindNoteReturn(){
    const links=[...this.root.querySelectorAll('[data-note-return]')],epoch=this.renderEpoch;
    // A pending fragment can be replaced after saving without a full render.
    const current=this.route?.lesson&&this.root.querySelector('#'+this.noteReturnId(this.route.lesson));
    if(current&&!links.includes(current))links.push(current);
    links.forEach(link=>link.onclick=e=>{
      if(this.renderEpoch!==epoch){e.preventDefault();return;}
      if(this.route?.view!=='lesson'||this.route.step!=='check'||link.dataset.noteReturn!==this.route.lesson.id)return;
      e.preventDefault();const field=this.root.querySelector('#learning-note');
      for(let parent=field?.parentElement;parent&&parent!==this.root;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;
      field?.focus?.({preventScroll:true});field?.scrollIntoView?.({block:'center',behavior:'instant'});
    });
  }
  noteExportMessage(){
    return learningNoteDraftEntries(this.progress).length?'本學科有筆記尚未保存；尚未保存筆記不包含在匯出。返回各節複製或重試，重新整理或關頁前請先複製。':'';
  }
  noteExportWarning(){
    const entries=learningNoteDraftEntries(this.progress).map(([id])=>allLessons(this.course).find(({lesson})=>lesson.id===id)).filter(Boolean);
    if(!entries.length)return '';
    const lactoseOnly=entries.length===1&&entries[0].lesson.id===LACTOSE_SITE_LESSON_ID&&this.subject.id==='chemistry';
    return `<div id="${lactoseOnly?'learning-lactose-note-pending':'learning-note-pending'}" class="learning-storage-status"><p>${esc(this.noteExportMessage())}</p>${entries.map(({topic,lesson})=>`<p><a id="${this.noteReturnId(lesson)}${entries.length>1?'-'+esc(lesson.id):''}" data-note-return="${esc(lesson.id)}" href="${esc(this.lessonPath(topic,lesson,'check'))}">返回${esc(lesson.title)}，複製或重試 →</a></p>`).join('')}</div>`;
  }
  lactosePractice(lesson,record){
    const html=renderPractice(lesson.practice,record.practice),latest=this.progress.readLatest();
    const persisted=latest?.records[lesson.id]?.practice,current=record.practice;
    const message=latest===null?'目前無法確認作答保存狀態；請先複製文字，並保留原始資料。':JSON.stringify(current)!==JSON.stringify(persisted)?'本頁作答尚未保存至瀏覽器；草稿仍保留，可先複製或從筆記與複習匯出。':current?'目前這份作答已保存在此瀏覽器。':'可先寫想法，也可以先看提示。';
    return html.replace(/(<span id="practice-save-status" role="status">)[\s\S]*?(<\/span>)/,(_match,start,end)=>start+esc(message)+end);
  }
  carbLesson(topic,lesson,step,record) {
    const current=LESSON_STEPS.indexOf(step),draft=this.carbNoteDrafts.get(lesson.id);
    const purposes=['成環、α／β 與變旋光','追蹤開環與閉環','作答並留下筆記'];
    return `${this.topbar(topic.title)}${this.pathContext?renderPathBanner(this.pathContext,this.pathPositions?.error):''}${this.invalidPathContext?'<p class="path-storage-warning">這一節不在這個專題裡，已開啟一般課程。<a href="#paths">看跨科專題 →</a></p>':''}
    
    ${this.lessonHead(lesson)}
    <nav class="learning-steps" aria-label="本題學習步驟">${LESSON_STEPS.map((s,i)=>`<a href="${this.lessonPath(topic,lesson,s)}" ${s===step?'aria-current="step"':''}><span aria-hidden="true">${i+1}</span><div><strong>${stepName(lesson,i)}</strong><small>${purposes[i]}</small></div></a>`).join('')}</nav>
    ${draft&&current!==2?`<p class="learning-carb-draft-warning" role="status">本題筆記尚未保存，文字仍保留於本次頁面。<a href="${this.lessonPath(topic,lesson,'check')}">回到筆記重試 →</a> 關頁或重新整理前請先複製。</p>`:''}
    <div class="learning-lesson-content">${current===0?this.principle(lesson):current===1?this.carbObservation(lesson):this.check(lesson,record)}</div>
    <div class="learning-lesson-footer"><span id="learning-storage-status" role="status">${esc(draft?'本題筆記尚未保存；關頁前請先複製。':this.progress.error||'學習紀錄保存在此瀏覽器')}</span>${current===0?`<a class="button-primary learning-primary" href="${this.lessonPath(topic,lesson,'observe')}">觀察 C1 變化 →</a>`:current===1?`<a class="button-primary learning-primary" href="${this.lessonPath(topic,lesson,'check')}">下一步：做練習題 →</a>`:''}</div>
    ${this.connections(lesson)}<details class="learning-sources"><summary>來源與延伸閱讀</summary>${this.sourceList(lesson.sourceIds)}${this.examReferences(lesson)}${lesson.related?.length?`<div class="learning-related">${lesson.related.map(id=>allLessons(this.course).find(x=>x.lesson.id===id)).filter(Boolean).map(({topic:t,lesson:l})=>`<a href="${this.lessonPath(t,l)}">${esc(l.title)} ↗</a>`).join('')}</div>`:''}</details>`;
  }
  carbObservation(lesson) {
    return `<article class="learning-carb-observe"><section class="learning-carb-guide" aria-labelledby="learning-carb-observe-title"><p class="learning-kicker">在 3D 中追蹤同一個 C1</p><h2 id="learning-carb-observe-title">觀察 C1 的開環與閉環</h2><p>看 C1 如何由環狀的四面體中心，回到開鏈的平面羰基，再從不同面閉環。</p><button class="button-primary learning-primary" id="learning-open-activity" type="button">${esc(lesson.activity.label)} · 開啟 3D ↗</button><p id="learning-carb-return" class="learning-carb-return">操作後，用工具上方「回到這一題」返回；再到「做練習題」作答。</p><p class="learning-carb-model-note">酸催化變旋機構的教學示意。原子與電子流用來對照結構；動畫不是實際反應軌跡。</p></section><section class="learning-carb-food" aria-labelledby="learning-carb-food-title"><p class="learning-kicker">${esc(lesson.example.food)}</p><h2 id="learning-carb-food-title">${esc(lesson.example.observation)}</h2><p>${esc(lesson.takeaway)}</p><div id="learning-case-explanation"><p>${esc(lesson.example.reason)}</p>${this.equation(lesson)}</div></section></article>`;
  }
  carbNote(record) {
    const draft=this.carbNoteDrafts.get(CARB_FOCUS_ID),note=draft?draft.note:record.note||'';
    const status=draft?this.carbNoteMessage(draft):this.progress.error?'目前保存狀態有問題；請保留文字，並確認下方狀態。':record.note?'已保存在此瀏覽器':'輸入後自動保存在此瀏覽器。';
    // HTML ignores one LF immediately after a textarea start tag. Supply that
    // parser-only LF so any LF at the beginning of the learner's text survives.
    return `<section class="learning-fieldnote learning-carb-note" aria-labelledby="learning-note-label"><div class="learning-carb-note-heading"><label id="learning-note-label" for="learning-note">學習筆記</label><span>自動保存在此瀏覽器</span></div><p>用自己的話說明：為什麼轉動視角或一般單鍵，不能把 α 換成 β？也可以留下還不懂的地方。</p><textarea id="learning-note" maxlength="10000" rows="4" aria-describedby="learning-note-status" placeholder="寫下你對 C1 開環、平面羰基與重新閉環的理解。">\n${esc(note)}</textarea><div class="learning-carb-note-status"><span id="learning-note-status" role="status" aria-live="off">${esc(status)}</span><button id="learning-note-retry" type="button" ${draft?'':'hidden'} ${draft?.conflict?'disabled':''}>重試保存筆記</button></div><div id="learning-note-conflict" ${draft?.conflict?'':'hidden'}><p>兩個視窗的筆記不同，已停止本頁重試。先分別複製兩份文字，再重新載入比較；不會自動覆寫另一頁。</p><label for="learning-note-remote">偵測衝突時，另一頁已保存的筆記</label><textarea id="learning-note-remote" rows="3" readonly>\n${esc(draft?.remoteNote||'')}</textarea></div></section>`;
  }
  carbNoteMessage(draft) {
    if(draft.conflict)return `尚未保存。${draft.error} 已停止本頁重試；請分別複製兩份筆記，再重新載入比較。`;
    return `尚未保存。${draft.error||'此瀏覽器目前無法寫入。'} 文字仍保留；可重試，關頁或重新整理前請先複製。`;
  }
  saveCarbNote(note,{explicit=false}={}) {
    const previous=this.carbNoteDrafts.get(CARB_FOCUS_ID);
    const draft=previous?.conflict?{...previous,note}:{note,error:''};this.carbNoteDrafts.set(CARB_FOCUS_ID,draft);
    let saved;
    if(draft.conflict)saved=null;
    else try{saved=this.progress.record(CARB_FOCUS_ID,{note});}catch(error){this.progress.error=error.message;saved=null;}
    if(saved===true)this.carbNoteDrafts.delete(CARB_FOCUS_ID);
    else{
      draft.error=draft.error||this.progress.error||'此瀏覽器目前無法寫入。';
      if(!draft.conflict&&/另一個視窗/.test(draft.error)){
        draft.conflict=true;
        const remote=this.progress.readLatest?.();
        draft.remoteNote=remote?.records[CARB_FOCUS_ID]?.note||'';
      }
    }
    const status=this.root.querySelector('#learning-note-status');
    if(status){status.setAttribute?.('aria-live',explicit?'polite':'off');const message=saved===true?'已保存在此瀏覽器':this.carbNoteMessage(draft);if(status.textContent!==message)status.textContent=message;}
    const retry=this.root.querySelector('#learning-note-retry');if(retry){retry.hidden=saved===true;retry.disabled=!!draft.conflict;}
    const conflict=this.root.querySelector('#learning-note-conflict');if(conflict)conflict.hidden=!draft.conflict;
    const remote=this.root.querySelector('#learning-note-remote');if(remote)remote.value=draft.remoteNote||'';
    this.storageStatus();return saved;
  }
  examReferences(lesson) {
    const refs=(lesson.examRefs || []).filter(r=>/^https:\/\//.test(r.url));
    return refs.length ? `<div class="learning-exam-refs"><h3>與歷屆題的連結</h3><p>以下是能力對應；本頁練習為原創，參考推理不是官方解答。</p><ul>${refs.map(ref=>`<li><a href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer">臺大 ${esc(ref.year)} · ${esc(ref.question)} ↗</a><span>${esc(ref.note)}</span></li>`).join('')}</ul></div>` : '';
  }
  observation(lesson) {
    const activity = lesson.activity;
    // This activity balances specified flows; pressure response belongs to the following ideal model.
    const membraneTarget = this.subject.id==='processing' && lesson.id==='proc-membrane-driving' && activity?.id===MEMBRANE_BALANCE_LAB_ID
      ? allLessons(this.course).find(({lesson:target})=>target.id==='proc-osmotic-driving') : null;
    const membraneBridge = membraneTarget ? `<p id="membrane-osmotic-bridge" class="learning-activity-scope">此處依指定透過比例做收支；比較壓差與水流的理想模型，見<a href="${esc(this.lessonPath(membraneTarget.topic,membraneTarget.lesson))}">${esc(membraneTarget.lesson.title)} →</a>。</p>` : '';
    if(lesson.id==='flavor-maillard-aroma'&&this.subject.id==='chemistry'&&activity?.id==='heterocycle-origin')return `<section id="aroma-evidence-practice" aria-label="吡嗪生成與香氣證據判讀"><h2>先分生成、存留、取樣與感知</h2><p>用指定條件的兩案檢查每一層可報告什麼；端點存量不自動等於累積生成量。可先作判斷，再看示範與證據；摘要附加本課筆記，原練習與答案保持。</p><div id="aroma-evidence-observe-lab"></div></section><details id="aroma-heterocycle-extension" class="learning-example-more"><summary>延伸：原五元雜環的雜原子來源與加工題材</summary><p>此台保留原前驅物、加工情境、首次回答與修訂。呋喃、吡咯與噻吩是五元環；本課主問題的吡嗪是含兩個N的六元環，不能用元素必要條件表代替其生成機制或定量證據。</p><p class="learning-activity-scope">${esc(activity.note||'')}</p><div id="learning-experiment"></div></details><details class="learning-example-more"><summary>連到食品：${esc(lesson.example.food)}</summary><p>${esc(lesson.example.observation)}</p><p>${esc(lesson.example.reason)}</p></details>`;
    if(lesson.id==='enzyme-initial-rate'&&this.subject.id==='chemistry'&&activity?.id==='enzyme-initial-rate')return `<section id="enzyme-evidence-practice" aria-label="由訊號到初速的量測取證"><h2>先問這個讀值代表什麼</h2><p>先寫初判，再按問題開啟證據。已掌握基本換算，可直接處理第二個未見案件；示範與提示另行記錄。完整摘要存入本課筆記，與酵素路徑共用草稿。</p><div id="enzyme-evidence-observe-lab"></div></section><details id="enzyme-mm-extension" class="learning-example-more"><summary>已有MM基礎後再看：指定模型的耗損與量測視窗</summary><p>下方沿用既有MM耗損模型，已給定Km與Vmax，沒有空白或訊號校正。它從準穩態之後的模型t=0起算，供比較視窗平均斜率與模型導數。可先補<a href="#learn/enzymes/enzyme-saturation/understand">初速飽和模型</a>與<a href="#learn/enzymes/enzyme-steady-state/understand">準穩態的生成／消失通量</a>再回來。</p><p class="learning-activity-scope">${esc(activity.note||'')}</p><div id="learning-experiment"></div></details><details class="learning-example-more"><summary>連到食品：${esc(lesson.example.food)}</summary><p>${esc(lesson.example.observation)}</p><p>${esc(lesson.example.reason)}</p></details>`;
    if (activity?.type==='experiment' && lesson.id===LACTOSE_SITE_LESSON_ID && ELECTRON_LIBRARY_IDS.includes(activity.id)) return `<div id="learning-lactose-site"></div><p class="learning-activity-scope lactose-site-original-scope">${esc(activity.note || '')} 本課提供中性 3D 端點與一般半縮醛教材推導的有限三步酸示意；沒有將計算示意當作乳糖實測路徑或完整自由箭推評分。下方工作台保留原糖苷水解路徑。</p><details id="lactose-site-workbench-details" class="lactose-site-original"><summary id="lactose-existing-workbench" tabindex="-1">再看已建的糖苷水解電子工作台</summary><div id="learning-experiment"></div></details><details class="learning-example-more"><summary>連到食品：${esc(lesson.example.food)}</summary><p>${esc(lesson.example.observation)}</p><p>${esc(lesson.example.reason)}</p></details>`;
    if (activity?.type === 'experiment') return `${activity.note && activity.id!=='lipid-atlas' && activity.id!=='human-lactase-evidence' && activity.id!=='sugar-chair-foundations' && activity.id!=='protein-structure-evidence' && activity.id!=='rheology-flow-evidence' && activity.id!==COCOA_STRUCTURE_LAB_ID && activity.id!==BIOTICS_LAB_ID && activity.id!==MAILLARD_STORAGE_LAB_ID && activity.id!==SOY_FERMENTATION_LAB_ID && activity.id!==FERMENTATION_REDOX_LAB_ID && activity.id!==GROWTH_ESTIMATION_LAB_ID && activity.id!==MICRO_RISK_LAB_ID && activity.id!==FLAVONOID_LAB_ID && activity.id!==MICRO_CELL_LAB_ID && activity.id!==PHAGE_LAB_ID && activity.id!==THERMAL_SIZE_LAB_ID && activity.id!==EVAPORATION_BALANCE_ID && activity.id!=='processing-package-transport' && activity.id!=='protein-hydration-evidence' && activity.id!=='processing-osmotic-driving' && activity.id!=='micro-ros-defense' && activity.id!=='dna-repair-evidence' && activity.id!=='garlic-reaction-ledger' && activity.id!=='fermentation-comparison-design' && activity.id!=='lipid-cleavage-ledger' && activity.id!=='natto-ammonia-evidence' && activity.id!=='injured-cell-evidence' && activity.id!=='heterocycle-origin' && activity.id!=='radical-ledger' && activity.id!=='protein-charge-curve' && activity.id!=='spore-survival' && activity.id!=='moisture-basis-ledger' && activity.id!=='dryer-air-ledger' && activity.id!=='hurdle-interaction-table' && activity.id!=='illness-mechanism-sort' && activity.id!=='thermal-resistance-chain' && activity.id!=='glycoside-absorption' && activity.id!=='browning-comparison' && activity.id!=='unsaponifiable-fraction' && activity.id!=='poultry-contamination' && activity.id!=='nutrient-retention' && activity.id!=='resveratrol-evidence' && activity.id!=='amino-stereo-practice' && activity.id!=='hydrolysis-identifiability' && activity.id!=='protein-quality-axes' && activity.id!=='precision-fermentation-reasoning' && activity.id!=='feedback-inhibition-reasoning' && activity.id!=='competitive-exclusion-reasoning' && activity.id!=='cheese-process-reasoning' && activity.id!=='malting-beer-reasoning' && activity.id!=='seafood-hazard-reasoning' && activity.id!=='miso-salt-reasoning' && activity.id!=='ethanol-partition-reasoning' && activity.id!=='pigment-joint-evidence' && activity.id!=='mn-defense-evidence' && activity.id!=='canned-food-cold-region-evidence' && activity.id!=='package-functions-reasoning' && activity.id!=='drying-integrated-reasoning' && activity.id!=='fermentation-physical-state-reasoning' && activity.id!=='protein-solvent-evidence' && activity.id!=='lyoprotectant-storage-evidence' && activity.id!==PROTEIN_QUALITY_LAB_ID && activity.id!==RESIDENCE_TIME_LAB_ID && activity.id!==THERMAL_PROCESS_COMPARISON_LAB_ID && activity.id!==BLANCHING_EVIDENCE_LAB_ID && activity.id!==MEMBRANE_BALANCE_LAB_ID && activity.id!==SUPERCRITICAL_CO2_LAB_ID && activity.id!==MEAT_MAP_LAB_ID && activity.id!==OUTBREAK_LAB_ID && activity.id!==FREEZE_COLLAPSE_LAB_ID && activity.id!==NITROSATION_LAB_ID && activity.id!==OLEATE_OXIDATION_LAB_ID && activity.id!==RICE_MILLING_LAB_ID && activity.id!==QPCR_LAB_ID && activity.id!==SAKE_LAB_ID && activity.id!==MICRO_ENZYME_LAB_ID && activity.id!==EXTRUSION_LAB_ID && activity.id!==CANNING_HEADSPACE_LAB_ID && activity.id!==XYLAN_LAB_ID && activity.id!=='tag-hydrolysis' && activity.id!==PIGMENT_LAB_ID && activity.id!==VITAMIN_C_LAB_ID && !DEPTH_EXPERIMENT_IDS.includes(activity.id) && !WATER_PHASE_IDS.includes(activity.id) && !COLLOID_EXPERIMENT_IDS.includes(activity.id) && !PROCESSING_EXPERIMENT_IDS.includes(activity.id) && !MICROBIOLOGY_EXPERIMENT_IDS.includes(activity.id) && !REFRIGERATION_EXPERIMENT_IDS.includes(activity.id) && !PSYCHROMETRIC_EXPERIMENT_IDS.includes(activity.id) && !DRYING_RATE_EXPERIMENT_IDS.includes(activity.id) && !ELECTRON_LIBRARY_IDS.includes(activity.id) && !ELECTRON_WORKBENCH_IDS.includes(activity.id) && !ENZYME_KINETICS_IDS.includes(activity.id) && !PEPTIDE_EXPERIMENT_IDS.includes(activity.id) && !AMINO_ACID_EXPERIMENT_IDS.includes(activity.id) && !OIL_REFINING_EXPERIMENT_IDS.includes(activity.id) && !THERMAL_HISTORY_EXPERIMENT_IDS.includes(activity.id) && activity.id!==YOGURT_LAB_ID && !SENSORY_EXPERIMENT_IDS.includes(activity.id) && activity.id!==EMULSION_LAB_ID && activity.id!==FOOD_ANALYSIS_ID && activity.id!==STARCH_STRUCTURE_LAB_ID && activity.id!==STARCH_DATA_LAB_ID && activity.id!==FRYING_LAB_ID && activity.id!==SORPTION_LAB_ID && activity.id!==MICRO_EVIDENCE_ID && activity.id!==HEAT_PENETRATION_ID && activity.id!=='lipid-sites' && activity.id!==CALIBRATION_LAB_ID ? `<p class="learning-activity-scope">${esc(activity.note)}</p>` : ''}${this.foundationEntry(lesson)}${membraneBridge}<div id="learning-experiment"></div>${lesson.id==='pigment-anthocyanin-assay'&&this.subject.id==='chemistry'?'<details id="pigment-comparison-bridge" class="learning-example-more"><summary>已會四讀值？再用光程與介質不同的新紀錄做比較</summary><p>這是另一組明示原創的匹配紀錄，先判斷可支持什麼，再選示範或新分析資料。變更紀錄不自動產生新實驗；兩個原量測示例仍彼此獨立。已懂基礎可直接進第二案。摘要附加這一課筆記。</p><div id="pigment-comparison-lab"></div></details>':''}${activity.id==='lipid-sites'?'<details class="learning-structure-extension"><summary>再往下一步：組出產物的雙鍵與 E/Z →</summary><div id="learning-lipid-products"></div></details>':''}<details class="learning-example-more"><summary>連到食品：${esc(lesson.example.food)}</summary><p>${esc(lesson.example.observation)}</p><p>${esc(lesson.example.reason)}</p></details>`;
    return `${this.proteinFunctionEntry(lesson)}${this.processPrerequisiteEntry(lesson)}<article class="learning-observation" ${lesson.id==='protein-hydrolysis'&&this.subject.id==='chemistry'?'id="protein-original-observation"':''}><div class="learning-case-number" aria-hidden="true">觀察</div><div><span class="learning-kicker">${esc(lesson.example.food)}</span><h2>${esc(lesson.example.observation)}</h2>${activity ? `<p>${esc(lesson.takeaway)}</p><button class="button-primary learning-primary" id="learning-open-activity">${esc(activity.label)} ↗</button><p class="learning-small">進入後可用上方「回到這一題」接續自測。</p>` : `<button class="button-secondary" id="learning-reveal">想好原因了，看解釋 →</button>`}<div id="learning-case-explanation" ${activity?'':'hidden'}><p>${esc(lesson.example.reason)}</p>${this.equation(lesson)}</div></div></article>`;
  }
  check(lesson, record) {
    const enzymeEvidenceEntry=lesson.id==='enzyme-evidence-limits'&&this.subject.id==='chemistry'?'<aside class="study-remedy"><p>原題練習的同曲線替代解釋保留。要換成由有限文件自主取證的新案件，可<a href="#learn/enzymes/enzyme-initial-rate/observe">回到量測取證活動</a>，或用<a href="#paths/enzyme-evidence-chain">酵素推理路徑</a>補回初速、參數與模型條件。取證摘要存入初速課筆記。</p></aside>':'';
    const thermalValidationHref=this.pathContext?decoratePath('#micro/micro-cases/micro-process-validation/check',this.pathContext.path.id,this.courses):'#micro/micro-cases/micro-process-validation/check';
    const thermalRoleEntry=lesson.id==='micro-process-validation'&&this.subject.id==='microbiology'?'<details class="learning-quickcheck" id="thermal-evidence-practice"'+(this.thermalReturnFocus?' open':'')+'><summary>延伸練習（選做）：分辨熱製程紀錄屬於確效、監測還是查核</summary><p>用到加工學的熱致死計算；摘要存入這一節的筆記。</p><div id="thermal-evidence-lesson-lab"></div></details>':lesson.id==='proc-thermal-validation'&&this.subject.id==='processing'?`<aside class="study-remedy"><p>本課的測量與製程範圍需要連到證據用途判讀。<a href="${esc(thermalValidationHref)}">進入確效／監測／查核判讀與撤提示遷移</a>；伴讀摘要存入該微生物課筆記。也可由<a href="#paths/thermal-evidence-chain">熱製程證據路徑</a>回補先備。</p></aside>`:'';
    if(lesson.practice) {
      const next=this.nextAction(lesson);
      const nextLink=`<a class="${this.pathContext?'button-primary learning-primary path-next':next.route?'button-primary learning-primary plan-next':'learning-back learning-next-lesson'}" href="${esc(next.href)}">${esc(next.label)} →</a>`;
      const original=`${enzymeEvidenceEntry}${this.isLactoseNote(lesson)?this.lactosePractice(lesson,record):renderPractice(lesson.practice,record.practice)}<details class="learning-quickcheck" open><summary>選擇題</summary>${this.quickCheck(lesson,record)}</details>${thermalRoleEntry}`;
      if(lesson.id==='pigment-flavonoid-structure'&&this.subject.id==='chemistry')return "<details id=\"flavonoid-retrieval-details\" class=\"learning-example-more foundation-entry\"><summary>收起名稱與提示，獨立判讀八張結構圖</summary><p>重用本課固定代表圖，先以自己的話命名與說明結構依據，再自行核對。不是未見分子盲測；已看過與未知曝光會分別保留。原導讀與兩例遷移仍可選用。</p><div id=\"flavonoid-retrieval-lab\"></div></details>"+'<details id="flavonoid-original-practice" class="learning-example-more"><summary>原有短答與兩例近遷移（開啟會記錄參考曝光）</summary>'+original+'</details>'+nextLink;
      // b43：屬於一課的小節，下一步只有一套（照課走），不再列主題的「接著可讀」
      const unit=this.unitAt(lesson);
      return original+(unit?renderExtrasHint(unit):renderTopicFollowup({subject:this.subject,topic:this.route?.topic,lesson,courses:this.courses,pathContext:this.pathContext}))+nextLink;
    }
    const next=this.pathContext?this.nextAction(lesson):null;
    return this.quickCheck(lesson,record)+(next?`<a class="button-primary learning-primary path-next" href="${esc(next.href)}">${esc(next.label)} →</a>`:'');
  }
  quickCheck(lesson, record) {
    const quiz=quizRecordState(this.subject.id,lesson,this.progress.data.records);
    if(quiz.versionMismatch)return `<div class="learning-check"><p role="status">題目資料版本不一致，請重新整理後再作答。</p>${this.isFocusedCarb(lesson)?this.carbNote(record):this.lessonNote(lesson,record)}</div>`;
    const updateNotice=quiz.blocked?'題目記錄位置已被既有資料使用；未讀取或覆寫，請先匯出紀錄。':quiz.special&&(record.answer!==undefined||(this.subject.id==='chemistry'&&lesson.id==='water-activity'&&Object.hasOwn(this.progress.data.records,WATER_QUIZ_V2_KEY)))&&quiz.record.answer===undefined?'請重新作答；先前的作答記錄保留。':'';
    return `<div class="learning-check"><h2>${esc(lesson.quiz.question)}</h2>${updateNotice?`<p role="status">${esc(updateNotice)}</p>`:''}<div class="learning-options">${lesson.quiz.options.map((option,i) => `<button data-quiz-answer="${i}" aria-pressed="${quiz.record.answer === i}" ${quiz.blocked?'disabled':''}><span>${String.fromCharCode(65+i)}</span>${esc(option)}</button>`).join('')}</div><div id="learning-answer" aria-live="polite">${this.answerFeedback(lesson,quiz.record)}</div>
    <details class="learning-misconception"><summary>常見誤解</summary><p><strong>${esc(lesson.misconception.claim)}</strong></p><p>${esc(lesson.misconception.correction)}</p></details>${this.isFocusedCarb(lesson)?this.carbNote(record):this.lessonNote(lesson,record)}</div>`;
  }
  answerFeedback(lesson,record) {
    if (record.answer === undefined) return '';
    const correct = record.answer === lesson.quiz.answer;
    const {topic} = this.route;
    const next = this.nextAction(lesson);
    return `<div class="learning-feedback ${correct?'is-correct':''}"><strong>${correct?'✓ 這題答對了。':'再想一下。'}</strong><p>${esc(lesson.quiz.explanation)}</p>${correct ? (this.pathContext||lesson.practice?'':`<a class="button-primary learning-primary" href="${esc(next.href)}">${esc(next.label)} →</a>`) : `<a href="${this.lessonPath(topic,lesson)}">回看原理 ↗</a>`}<button class="learning-retry" data-reset-answer>重新練習</button></div>`;
  }
  sourceList(ids = []) {
    return `<ul>${ids.map(id => this.course.sources.find(s => s.id === id)).filter(s => s && /^https:\/\//.test(s.url)).map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ↗</a><span>${esc(s.publisher || '')}</span></li>`).join('')}</ul>`;
  }
  review() {
    const summary = learningSummary(this.course,this.progress.data);
    const saved = allLessons(this.course).filter(({lesson}) => {const r=this.progress.data.records[lesson.id];return r?.starred || r?.note;});
    const practices=practiceReviewEntries(this.course,this.progress.data);
    const noteMessage=this.noteExportMessage(),noteWarning=this.noteExportWarning();
    return `${this.topbar('筆記與複習')}<header class="learning-heading"><h1>筆記與複習</h1><p>${summary.passed.length} / ${summary.total} 個小節自測通過</p></header>${noteWarning}<div class="learning-review-toolbar"><span class="learning-review-subject">${esc(this.subject.title)}紀錄</span><button id="learning-export">匯出學習紀錄</button><button id="learning-import">匯入紀錄</button><input id="learning-import-file" type="file" accept=".json,application/json" hidden><a href="#lab/notebook">3D 實驗筆記 ↗</a></div><p id="learning-storage-status" class="learning-storage-status" role="status">${esc(noteMessage || this.progress.error || '單元筆記、自測與收藏保存在此瀏覽器。')}</p>${this.progress.locked?'<button id="learning-export-raw">匯出未修改的原始資料</button>':''}
    <section class="learning-review-section"><h2>待複習 <span>${summary.retry.length}</span></h2>${summary.retry.length ? `<div class="learning-unit-list">${summary.retry.map(({topic,lesson}) => this.unitRow(topic,lesson)).join('')}</div>` : '<p class="learning-empty-line">無待複習單元</p>'}</section>
    ${practices.length?`<section class="learning-review-section"><h2>作答與修訂 <span>${practices.length}</span></h2>${practices.map(({topic,lesson,practice:p})=>`<article class="learning-saved-note"><a href="${this.lessonPath(topic,lesson,'check')}">${esc(lesson.title)} ↗</a><p class="practice-review-excerpt">${esc(p.revision||p.response||p.transfer||'已保留之前的作答。')}</p><small>${p.revision?'已有修訂':p.response?'已有原稿':'已有練習'}${p.history.length?` · 保留 ${p.history.length} 次作答`:''} · 自評練習，未自動評分</small></article>`).join('')}</section>`:''}
    <section class="learning-review-section"><h2>收藏與筆記 <span>${saved.length}</span></h2>${saved.length ? saved.map(({topic,lesson}) => `<article class="learning-saved-note"><a href="${this.lessonPath(topic,lesson,'check')}">${esc(lesson.title)} ↗</a><p>${esc(this.progress.data.records[lesson.id].note || '已收藏')}</p></article>`).join('') : '<p class="learning-empty-line">尚無收藏或筆記</p>'}</section>`;
  }
  missing() { return `${this.topbar()}<div class="learning-empty"><h1>找不到這一節</h1><a href="${this.base}/map">回到全部課程 →</a></div>`; }
  thermalRemedyOpener(isCurrent){
    return (remedy,context)=>{
      if(isCurrent()!==true)return false;
      const begin=()=>beginThermalRemedyReturn(this.progresses.microbiology,{...context,sourceHref:this.thermalSourceHash,remedyId:remedy.id,courses:this.courses});
      // 補救段落在別科的課裡：目錄模式下先抓那個主題的課文（返回票據要核對段落原文），再發票據並前往。
      const missing=this.loader?requiredTopics(remedy.href,subjectForPath(remedy.href),this.courses).map(({subjectId,topicIds})=>({subjectId,topicIds:unloadedTopicIds(this.courses[subjectId],topicIds)})).filter(({topicIds})=>topicIds.length):[];
      if(missing.length){
        this.loader.ensure(missing,this.courses).then(()=>{if(isCurrent()!==true)return;this.navigate(begin()||remedy.href);},()=>{if(isCurrent()===true)this.navigate(remedy.href);});
        return true;
      }
      const href=begin();if(!href)return false;this.navigate(href);return true;
    };
  }
  bind() {
    const $ = s => this.root.querySelector(s);
    if(this.route?.view==='course')this.bindUnitKeypoints();
    const thermalEpoch=this.renderEpoch,thermalContext=this.foundationRemedy;
    this.root.querySelectorAll('[data-thermal-remedy-return]').forEach(link=>link.onclick=e=>{e.preventDefault();if(this.renderEpoch!==thermalEpoch)return false;const href=followThermalRemedyReturn(this.progresses.microbiology,thermalContext,this.courses);if(!href){const status=$('[data-thermal-return-status]');if(status)status.textContent='原活動或題設已變，這個返回已失效；請由原熱處理入口繼續。原稿沒有被重設。';return false;}this.navigate(href);return true;});
    this.root.querySelectorAll('[data-protein-path-focus]').forEach(button=>button.onclick=()=>{const target=$('#protein-path-practice');if(target){target.tabIndex=-1;target.focus?.({preventScroll:true});target.scrollIntoView?.({block:'start',behavior:'instant'});}});
    this.root.querySelectorAll('[data-drying-path-focus]').forEach(button=>button.onclick=()=>{const target=$('#drying-path-practice');if(target){target.tabIndex=-1;target.focus?.({preventScroll:true});target.scrollIntoView?.({block:'start',behavior:'instant'});}});
    this.root.querySelectorAll('[data-fermentation-path-focus]').forEach(button=>button.onclick=()=>{const target=$('#fermentation-path-practice');if(target){target.tabIndex=-1;target.focus?.({preventScroll:true});target.scrollIntoView?.({block:'start',behavior:'instant'});}});
    this.root.querySelectorAll('[data-thermal-evidence-path-focus]').forEach(button=>button.onclick=()=>{const target=$('#thermal-evidence-path-practice');if(target){target.tabIndex=-1;target.focus?.({preventScroll:true});target.scrollIntoView?.({block:'start',behavior:'instant'});}});
    this.root.querySelectorAll('[data-enzyme-evidence-path-focus]').forEach(button=>button.onclick=()=>{const target=$('#enzyme-evidence-path-practice');if(target){target.tabIndex=-1;target.focus?.({preventScroll:true});target.scrollIntoView?.({block:'start',behavior:'instant'});}});
    const enzymePathLab=$('#enzyme-evidence-path-lab');
    if(enzymePathLab&&this.route.view==='path'&&this.route.id==='enzyme-evidence-chain'){
      const epoch=this.renderEpoch,owner=this.progresses.chemistry;
      const onSaveSummary=enzymeEvidenceNoteSaver({courses:this.courses,progresses:this.progresses,isCurrent:()=>this.renderEpoch===epoch&&this.route.view==='path'&&this.route.id==='enzyme-evidence-chain'});
      if(onSaveSummary)this.disposals.push(mountEnzymeEvidenceLab(enzymePathLab,{draftOwner:owner,draftKey:'enzyme-evidence-chain',onSaveSummary}));
      else enzymePathLab.textContent='酵素取證伴讀或化學學習紀錄暫時無法載入；請稍後重試。';
    }
    const thermalPathLab=$('#thermal-evidence-path-lab');
    if(thermalPathLab&&this.route.view==='path'&&this.route.id==='thermal-evidence-chain'){
      const epoch=this.renderEpoch,owner=this.progresses.microbiology;
      const onSaveSummary=thermalEvidenceNoteSaver({courses:this.courses,progresses:this.progresses,isCurrent:()=>this.renderEpoch===epoch&&this.route.view==='path'&&this.route.id==='thermal-evidence-chain'});
      if(onSaveSummary)this.disposals.push(mountThermalEvidenceLab(thermalPathLab,{draftOwner:owner,draftKey:'thermal-evidence-chain',onSaveSummary,onOpenRemedy:this.thermalRemedyOpener(()=>this.renderEpoch===epoch&&this.route.view==='path'&&this.route.id==='thermal-evidence-chain')}));
      else thermalPathLab.textContent='熱製程伴讀或微生物學習紀錄暫時無法載入；請稍後重試。';
    }
    const fermentationPathLab=$('#fermentation-path-lab');
    if(fermentationPathLab&&this.route.view==='path'&&this.route.id==='fermentation-evidence-chain'){
      const epoch=this.renderEpoch,owner=this.progresses.microbiology;
      const onSaveSummary=fermentationPathNoteSaver({courses:this.courses,progresses:this.progresses,isCurrent:()=>this.renderEpoch===epoch&&this.route.view==='path'&&this.route.id==='fermentation-evidence-chain'});
      if(onSaveSummary)this.disposals.push(mountFermentationPathLab(fermentationPathLab,{draftOwner:owner,draftKey:'fermentation-evidence-chain',onSaveSummary}));
      else fermentationPathLab.textContent='發酵伴讀內容或微生物學習紀錄暫時無法載入；原有課程與筆記保持，請稍後重試。';
    }
    const dryingPathLab=$('#drying-path-lab');
    if(dryingPathLab&&this.route.view==='path'&&this.route.id==='drying-evidence-chain'){
      const epoch=this.renderEpoch,owner=this.progresses.processing;
      const onSaveSummary=dryingPathNoteSaver({courses:this.courses,progresses:this.progresses,isCurrent:()=>this.renderEpoch===epoch&&this.route.view==='path'&&this.route.id==='drying-evidence-chain'});
      if(onSaveSummary)this.disposals.push(mountDryingPathLab(dryingPathLab,{draftOwner:owner,draftKey:'drying-evidence-chain',onSaveSummary}));
      else dryingPathLab.textContent='乾燥伴讀內容或加工學習紀錄暫時無法載入；原有課程與筆記保持，請稍後重試。';
    }
    const pathLab=$('#protein-path-lab');
    if(pathLab&&this.route.view==='path'&&this.route.id==='protein-evidence-chain'){
      const epoch=this.renderEpoch,owner=this.progresses.chemistry;
      const onSaveSummary=proteinPathNoteSaver({courses:this.courses,progresses:this.progresses,isCurrent:()=>this.renderEpoch===epoch&&this.route.view==='path'&&this.route.id==='protein-evidence-chain'});
      if(onSaveSummary)this.disposals.push(mountProteinPathLab(pathLab,{draftOwner:owner,draftKey:'protein-evidence-chain',onSaveSummary}));
      else pathLab.textContent='蛋白伴讀內容或學習紀錄暫時無法載入；原有課程與筆記保持，請稍後重試。';
    }
    const viewTabs=[...this.root.querySelectorAll('[data-topic-view]')];
    if(viewTabs.length){const show=(view,focus)=>{viewTabs.forEach(t=>{const on=t.dataset.topicView===view;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;if(on&&focus)t.focus();});$('#study-topic-principles').hidden=view!=='principles';$('#study-topic-unitview').hidden=view!=='units';};viewTabs.forEach((t,i)=>{t.onclick=()=>show(t.dataset.topicView);t.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(viewTabs[(i+1)%viewTabs.length].dataset.topicView,true);}};});}
    if ($('#learning-molecule')) {
      const molecule = this.molecules.find(m => m.id === 'glucose-beta');
      if (molecule) {
        const host = $('#learning-molecule'), epoch = this.renderEpoch; let disposed = false;
        this.disposals.push(() => { disposed = true; });
        loadActivityExport('MoleculeViewer').then((MoleculeViewer) => {
          if (disposed || this.renderEpoch !== epoch || host.isConnected === false) return;
          const viewer = new MoleculeViewer(host); viewer.showH = false; viewer.showLabels = false;
          viewer.setMolecule(molecule,{fit:true}); this.disposals.push(() => viewer.dispose());
        }).catch(() => { if (!disposed) host.innerHTML='<p class="learning-preview-fallback">3D 預覽不可用，仍可閱讀課程與操作計算。</p>'; });
      }
    }
    if($('#study-search-form')) $('#study-search-form').onsubmit=e=>{e.preventDefault();const q=$('#study-search').value.trim().slice(0,120);if(q)this.navigate(this.base+'/map?q='+encodeURIComponent(q));};
    const updateSearch=()=>{
      Object.values(this.progresses).forEach(p=>p?.refresh?.());
      this.query=$('#learning-search').value.slice(0,120);
      const tabs=$('.study-catalog-tabs');if(tabs)tabs.hidden=!!this.query.trim();
      const scope=$('.study-search-scope');if(scope)scope.hidden=!this.query.trim();
      const params=new URLSearchParams();if(this.query)params.set('q',this.query);if(this.searchScope!=='all')params.set('scope',this.searchScope);
      this.onSearch(this.base+'/map'+(params.size?'?'+params:''));
      const results=$('#learning-topic-results');
      const showResults=()=>{results.innerHTML=this.topicResults(this.query);const clear=$('#study-clear-search');if(clear)clear.onclick=()=>{$('#learning-search').value='';updateSearch();$('#learning-search').focus();};};
      // 搜尋要比對課文全文：目錄模式下先抓搜尋範圍內各科尚未載入的主題；期間輸入或範圍變了就不顯示舊結果。
      const missing=this.missingTopics(this.base+'/map?'+params);
      if(!missing.length){showResults();return;}
      const epoch=this.renderEpoch,query=this.query,searchScope=this.searchScope;
      results.innerHTML='<p class="learning-results-count" role="status" aria-busy="true">課程內容載入中，搜尋完成後顯示結果…</p>';
      this.loader.ensure(missing,this.courses).then(()=>{if(this.renderEpoch!==epoch||this.query!==query||this.searchScope!==searchScope)return;showResults();},error=>{
        if(this.renderEpoch!==epoch||this.query!==query||this.searchScope!==searchScope)return;
        results.innerHTML=`<p class="learning-results-count" role="status">課程內容暫時無法載入：${esc(error?.message||'')}。<button type="button" id="study-search-retry">重試</button></p>`;
        const retry=$('#study-search-retry');if(retry)retry.onclick=updateSearch;
      });
    };
    if($('#learning-search')){
      $('#learning-search').oninput=updateSearch;
      $('#learning-search-form').onsubmit=e=>{e.preventDefault();updateSearch();};
      this.root.querySelectorAll('[name="search-scope"]').forEach(input=>input.onchange=()=>{this.searchScope=input.value;updateSearch();});
      const clear=$('#study-clear-search');if(clear)clear.onclick=()=>{$('#learning-search').value='';updateSearch();$('#learning-search').focus();};
    }
    if($('#study-topic-search')) $('#study-topic-search').oninput=e=>{
      const {topic}=this.route,matches=matchingTopicLessons(topic,e.target.value.slice(0,120));
      $('#study-topic-units').innerHTML=!e.target.value.trim()?this.sectionedUnits(topic):(e.target.value.trim()?`<p class="learning-results-count" role="status">找到 ${matches.length} 個小節</p>`:'')+matches.map(lesson=>this.unitRow(topic,lesson,topic.lessons.indexOf(lesson),this.subject,!!e.target.value.trim())).join('')+(!matches.length?'<p class="learning-empty-line">沒有符合的小節，試試其他關鍵字。</p>':'');
    };
    const {lesson,topic,step} = this.route;
    this.bindNoteReturn();
    if (lesson) {
      const focusedCarb=this.isFocusedCarb(lesson),epoch=this.renderEpoch;
      const liveCarb=()=>this.renderEpoch===epoch&&this.isFocusedCarb(lesson);
      const liveLesson=()=>this.renderEpoch===epoch&&this.route?.view==='lesson'&&this.route.lesson?.id===lesson.id;
      const saveSummary=summary=>liveLesson()?this.appendActivityNote(lesson.id,summary,{baseNote:this.noteBase}):false;
      const saveWorkbench=summary=>liveLesson()?appendWorkbenchSummary(this.progress,lesson.id,summary,{baseNote:this.noteBase,onStatus:saved=>this.updateLessonNoteStatus(saved,lesson.id,{explicit:true})}):false;
      if(step==='check'&&this.subject.id==='chemistry'&&lesson.id==='pigment-flavonoid-structure'){
        const details=$('#flavonoid-retrieval-details'),target=$('#flavonoid-retrieval-lab'),legacy=$('#flavonoid-original-practice'),sources=this.root.querySelector('.learning-sources'),owner=this.progress,key=lesson.id;
        const exposure=()=>{if(legacy?.open||sources?.open)noteFlavonoidReferenceExposure(owner,key);return readFlavonoidExposure(owner,key);};
        for(const fold of [legacy,sources])if(fold){const old=fold.ontoggle,track=e=>{if(liveLesson()&&fold.open)noteFlavonoidReferenceExposure(owner,key);old?.call(fold,e);};fold.ontoggle=track;this.disposals.push(()=>{if(fold.ontoggle===track)fold.ontoggle=old??null;});}
        let stop=null,generation=0;
        const sync=()=>{if(!liveLesson()||!details||!target)return;if(details.open&&!stop){const own=++generation,isCurrent=()=>liveLesson()&&details.open&&generation===own&&typeof stop==='function';const dispose=mountFlavonoidRetrievalLab(target,{draftOwner:owner,draftKey:key,readExposure:exposure,onSaveSummary:summary=>isCurrent()?saveWorkbench(summary):false});stop=()=>{generation++;dispose();};}else if(!details.open&&stop){stop();stop=null;}if(details)flavonoidRetrievalDetailsByOwner.set(owner,details.open);};
        if(details){details.ontoggle=sync;if(flavonoidRetrievalDetailsByOwner.get(owner)){details.open=true;sync();}this.disposals.push(()=>{flavonoidRetrievalDetailsByOwner.set(owner,details.open);details.ontoggle=null;if(stop){stop();stop=null;}});}
      }
      if(step==='observe'&&this.subject.id==='chemistry'){
        for(const [lightBranch,lightLesson,continueTarget]of [['light','vitamin-light','#learning-reveal'],['temperature','processing-temperature','#learning-experiment']]){
          if(lesson.id!==lightLesson)continue;
          const lightDetails=$('#light-temperature-'+lightBranch+'-details'),lightTarget=$('#light-temperature-'+lightBranch+'-lab');if(!lightDetails||!lightTarget)continue;
          const owner=this.progress,key='light-temperature:'+lightBranch;let byKey=lightTemperatureDetailsByOwner.get(owner);if(!byKey){byKey=new Map();lightTemperatureDetailsByOwner.set(owner,byKey);}
          let stopLight=null,lightGeneration=0;
          const syncLight=()=>{
            if(!liveLesson())return;
            if(lightDetails.open&&!stopLight){
              const ownGeneration=++lightGeneration,isCurrent=()=>liveLesson()&&lightDetails.open&&lightGeneration===ownGeneration&&typeof stopLight==='function';
              const dispose=mountLightTemperatureLab(lightTarget,{branch:lightBranch,draftOwner:owner,draftKey:key,onSaveSummary:summary=>isCurrent()?saveWorkbench(summary):false,onContinueToLesson:()=>{
                if(!isCurrent())return false;lightDetails.open=false;syncLight();const original=$(continueTarget);if(!original)return false;if(continueTarget==='#learning-experiment')original.setAttribute?.('tabindex','-1');original.focus?.({preventScroll:true});original.scrollIntoView?.({block:'center',behavior:'auto'});return true;
              }});
              stopLight=()=>{lightGeneration++;dispose();};
            }else if(!lightDetails.open&&stopLight){stopLight();stopLight=null;}
            byKey.set(key,lightDetails.open);
          };
          lightDetails.ontoggle=syncLight;if(byKey.get(key)){lightDetails.open=true;syncLight();}
          this.disposals.push(()=>{byKey.set(key,lightDetails.open);lightDetails.ontoggle=null;if(stopLight){stopLight();stopLight=null;}});
        }
      }
      if(step==='observe'&&this.subject.id==='chemistry'){
        for(const [rsBranch,rsLesson]of [['retention','vitamin-true-retention'],['size','colloid-size-distribution']]){
          if(lesson.id!==rsLesson)continue;
          const rsDetails=$('#retention-size-'+rsBranch+'-details'),rsTarget=$('#retention-size-'+rsBranch+'-lab');if(!rsDetails||!rsTarget)continue;
          const owner=this.progress,key='retention-size:'+rsBranch;let byKey=retentionSizeDetailsByOwner.get(owner);if(!byKey){byKey=new Map();retentionSizeDetailsByOwner.set(owner,byKey);}
          let stopRs=null,rsGeneration=0;
          const syncRs=()=>{
            if(!liveLesson())return;
            if(rsDetails.open&&!stopRs){
              const ownGeneration=++rsGeneration,isCurrent=()=>liveLesson()&&rsDetails.open&&rsGeneration===ownGeneration&&typeof stopRs==='function';
              const dispose=mountRetentionSizeLab(rsTarget,{branch:rsBranch,draftOwner:owner,draftKey:key,onSaveSummary:summary=>isCurrent()?saveWorkbench(summary):false,onContinueToLesson:()=>{
                if(!isCurrent())return false;rsDetails.open=false;syncRs();const original=$('#learning-experiment');if(!original)return false;original.setAttribute?.('tabindex','-1');original.focus?.({preventScroll:true});original.scrollIntoView?.({block:'center',behavior:'auto'});return true;
              }});
              stopRs=()=>{rsGeneration++;dispose();};
            }else if(!rsDetails.open&&stopRs){stopRs();stopRs=null;}
            byKey.set(key,rsDetails.open);
          };
          rsDetails.ontoggle=syncRs;if(byKey.get(key)){rsDetails.open=true;syncRs();}
          this.disposals.push(()=>{byKey.set(key,rsDetails.open);rsDetails.ontoggle=null;if(stopRs){stopRs();stopRs=null;}});
        }
      }
      if(step==='observe'&&this.subject.id==='microbiology'){
        for(const [microBranch,microLesson,continueTarget]of [['d-value','micro-spores','#learning-experiment'],['cfu','micro-growth-cycle','#learning-reveal']]){
          if(lesson.id!==microLesson)continue;
          const microDetails=$('#micro-foundation-'+microBranch+'-details'),microTarget=$('#micro-foundation-'+microBranch+'-lab');if(!microDetails||!microTarget)continue;
          const owner=this.progress,key='micro-foundation:'+microBranch;let byKey=microFoundationDetailsByOwner.get(owner);if(!byKey){byKey=new Map();microFoundationDetailsByOwner.set(owner,byKey);}
          let stopMicro=null,microGeneration=0;
          const syncMicro=()=>{
            if(!liveLesson())return;
            if(microDetails.open&&!stopMicro){
              const ownGeneration=++microGeneration,isCurrent=()=>liveLesson()&&microDetails.open&&microGeneration===ownGeneration&&typeof stopMicro==='function';
              const dispose=mountMicroFoundationLab(microTarget,{branch:microBranch,draftOwner:owner,draftKey:key,onSaveSummary:summary=>isCurrent()?saveWorkbench(summary):false,onContinueToLesson:()=>{
                if(!isCurrent())return false;microDetails.open=false;syncMicro();const original=$(continueTarget);if(!original)return false;if(continueTarget==='#learning-experiment')original.setAttribute?.('tabindex','-1');original.focus?.({preventScroll:true});original.scrollIntoView?.({block:'center',behavior:'auto'});return true;
              }});
              stopMicro=()=>{microGeneration++;dispose();};
            }else if(!microDetails.open&&stopMicro){stopMicro();stopMicro=null;}
            byKey.set(key,microDetails.open);
          };
          microDetails.ontoggle=syncMicro;if(byKey.get(key)){microDetails.open=true;syncMicro();}
          this.disposals.push(()=>{byKey.set(key,microDetails.open);microDetails.ontoggle=null;if(stopMicro){stopMicro();stopMicro=null;}});
        }
      }
      if(step==='observe'&&this.subject.id==='processing'){
        for(const [processBranch,processLesson]of [['evaporation','proc-vacuum-evaporation'],['freeze-drying','proc-freeze-drying']]){
          if(lesson.id!==processLesson)continue;
          const processDetails=$('#process-prerequisite-'+processBranch+'-details'),processTarget=$('#process-prerequisite-'+processBranch+'-lab');if(!processDetails||!processTarget)continue;
          const owner=this.progress,key='process-prerequisite:'+processBranch;let byKey=processPrerequisiteDetailsByOwner.get(owner);if(!byKey){byKey=new Map();processPrerequisiteDetailsByOwner.set(owner,byKey);}
          let stopProcess=null,processGeneration=0;
          const syncProcess=()=>{
            if(!liveLesson())return;
            if(processDetails.open&&!stopProcess){
              const ownGeneration=++processGeneration,isCurrent=()=>liveLesson()&&processDetails.open&&processGeneration===ownGeneration&&typeof stopProcess==='function';
              const dispose=mountProcessPrerequisiteLab(processTarget,{branch:processBranch,draftOwner:owner,draftKey:key,onSaveSummary:summary=>isCurrent()?saveWorkbench(summary):false,onContinueToLesson:()=>{
                if(!isCurrent())return false;processDetails.open=false;syncProcess();const original=$('#learning-reveal');if(!original)return false;original.focus?.({preventScroll:true});original.scrollIntoView?.({block:'center',behavior:'auto'});return true;
              }});
              stopProcess=()=>{processGeneration++;dispose();};
            }else if(!processDetails.open&&stopProcess){stopProcess();stopProcess=null;}
            byKey.set(key,processDetails.open);
          };
          processDetails.ontoggle=syncProcess;if(byKey.get(key)){processDetails.open=true;syncProcess();}
          this.disposals.push(()=>{byKey.set(key,processDetails.open);processDetails.ontoggle=null;if(stopProcess){stopProcess();stopProcess=null;}});
        }
      }
      const proteinDetails=$('#protein-function-details'),proteinTarget=$('#protein-function-lab');
      if(proteinDetails&&proteinTarget&&step==='observe'&&this.subject.id==='chemistry'&&lesson.id==='protein-hydrolysis'){
        const owner=this.progress;let stopProtein=null,proteinGeneration=0;
        const syncProtein=()=>{
          if(!liveLesson())return;
          if(proteinDetails.open&&!stopProtein){
            const ownGeneration=++proteinGeneration,isCurrent=()=>liveLesson()&&proteinDetails.open&&proteinGeneration===ownGeneration&&typeof stopProtein==='function';
            const dispose=mountProteinFunctionLab(proteinTarget,{draftOwner:owner,draftKey:'protein-function',onSaveSummary:summary=>isCurrent()?saveWorkbench(summary):false,onContinueToLesson:()=>{
              if(!isCurrent())return false;proteinDetails.open=false;syncProtein();const original=$('#learning-reveal');if(!original)return false;original.focus?.({preventScroll:true});original.scrollIntoView?.({block:'center',behavior:'auto'});return true;
            }});
            stopProtein=()=>{proteinGeneration++;dispose();};
          }else if(!proteinDetails.open&&stopProtein){stopProtein();stopProtein=null;}
          proteinFunctionDetailsByOwner.set(owner,proteinDetails.open);
        };
        proteinDetails.ontoggle=syncProtein;if(proteinFunctionDetailsByOwner.get(owner)){proteinDetails.open=true;syncProtein();}
        this.disposals.push(()=>{proteinFunctionDetailsByOwner.set(owner,proteinDetails.open);proteinDetails.ontoggle=null;if(stopProtein){stopProtein();stopProtein=null;}});
      }
      const bindFoundation=(kind,mount,key,continueKey)=>{
        const bridge=$('#foundation-'+kind+'-details'),target=$('#foundation-'+kind+'-lab');if(!bridge||!target)return;
        const owner=this.progress;let byKey=foundationDetailsByOwner.get(owner);if(!byKey){byKey=new Map();foundationDetailsByOwner.set(owner,byKey);}
        let stop=null,generation=0;
        const sync=()=>{
          if(!liveLesson())return;
          if(bridge.open&&!stop){
            const ownGeneration=++generation,isCurrent=()=>liveLesson()&&bridge.open&&generation===ownGeneration&&typeof stop==='function';
            const options={draftOwner:owner,draftKey:key,onSaveSummary:summary=>isCurrent()?saveWorkbench(summary):false};
            options[continueKey]=()=>{if(!isCurrent())return false;bridge.open=false;sync();const original=$('#learning-experiment');if(original){original.tabIndex=-1;original.focus?.({preventScroll:true});original.scrollIntoView?.({block:'start',behavior:'auto'});}return true;};
            const dispose=mount(target,options);stop=()=>{generation++;dispose();};
          }else if(!bridge.open&&stop){stop();stop=null;}
          byKey.set(key,bridge.open);
        };
        bridge.ontoggle=sync;if(byKey.get(key)){bridge.open=true;sync();}
        this.disposals.push(()=>{byKey.set(key,bridge.open);bridge.ontoggle=null;if(stop){stop();stop=null;}});
      };
      if(step==='observe'&&this.subject.id==='chemistry'){
        if(lesson.id==='carb-hfcs-process')bindFoundation('hfcs',mountHfcsFoundationLab,'hfcs-foundation','onContinueToLedger');
        if(lesson.id==='lipid-unsaponifiable-fraction')bindFoundation('unsapon',mountUnsaponifiableFoundationLab,'unsaponifiable-foundation','onContinueToWorkbench');
      }
      const pigmentBridge=$('#pigment-comparison-bridge'),pigmentComparisonTarget=$('#pigment-comparison-lab');
      if(pigmentBridge&&pigmentComparisonTarget&&step==='observe'&&this.subject.id==='chemistry'&&lesson.id==='pigment-anthocyanin-assay'){
        const owner=this.progress;let stopComparison=null,comparisonGeneration=0;
        const syncComparison=()=>{
          if(!liveLesson())return;
          if(pigmentBridge.open){
            if(!stopComparison){const mountedGeneration=++comparisonGeneration;const disposeComparison=mountPigmentComparisonLab(pigmentComparisonTarget,{draftOwner:owner,draftKey:'pigment-comparison',onSaveSummary:summary=>liveLesson()&&pigmentBridge.open&&comparisonGeneration===mountedGeneration&&typeof stopComparison==='function'?saveWorkbench(summary):false});stopComparison=()=>{comparisonGeneration++;disposeComparison();};}
          }else if(stopComparison){stopComparison();stopComparison=null;}
          pigmentComparisonDetailsByOwner.set(owner,pigmentBridge.open);
        };
        pigmentBridge.ontoggle=syncComparison;
        if(pigmentComparisonDetailsByOwner.get(owner)){pigmentBridge.open=true;syncComparison();}
        this.disposals.push(()=>{pigmentComparisonDetailsByOwner.set(owner,pigmentBridge.open);pigmentBridge.ontoggle=null;if(stopComparison){stopComparison();stopComparison=null;}});
      }
      const aromaObserveLab=$('#aroma-evidence-observe-lab');
      if(aromaObserveLab&&step==='observe'&&this.subject.id==='chemistry'&&lesson.id==='flavor-maillard-aroma'){
        this.disposals.push(mountAromaEvidenceLab(aromaObserveLab,{draftOwner:this.progress,draftKey:'aroma-evidence-chain',onSaveSummary:saveWorkbench}));
        const extension=$('#aroma-heterocycle-extension'),owner=this.progress;
        if(extension){if(aromaLegacyDetailsByOwner.has(owner))extension.open=aromaLegacyDetailsByOwner.get(owner);extension.ontoggle=()=>{if(liveLesson())aromaLegacyDetailsByOwner.set(owner,extension.open);};this.disposals.push(()=>{aromaLegacyDetailsByOwner.set(owner,extension.open);extension.ontoggle=null;});}
      }
      const enzymeObserveLab=$('#enzyme-evidence-observe-lab');
      if(enzymeObserveLab&&step==='observe'&&this.subject.id==='chemistry'&&lesson.id==='enzyme-initial-rate'){
        this.disposals.push(mountEnzymeEvidenceLab(enzymeObserveLab,{draftOwner:this.progress,draftKey:'enzyme-evidence-chain',onSaveSummary:saveWorkbench}));
        const extension=$('#enzyme-mm-extension'),owner=this.progress;
        if(extension){if(enzymeProgressDetailsByOwner.has(owner))extension.open=enzymeProgressDetailsByOwner.get(owner);extension.ontoggle=()=>{if(liveLesson())enzymeProgressDetailsByOwner.set(owner,extension.open);};this.disposals.push(()=>{enzymeProgressDetailsByOwner.set(owner,extension.open);extension.ontoggle=null;});}
      }
      const thermalLessonLab=$('#thermal-evidence-lesson-lab');
      if(thermalLessonLab&&step==='check'&&this.subject.id==='microbiology'&&lesson.id==='micro-process-validation')this.disposals.push(mountThermalEvidenceLab(thermalLessonLab,{draftOwner:this.progress,draftKey:'thermal-evidence-chain',onSaveSummary:saveWorkbench,onOpenRemedy:this.thermalRemedyOpener(liveLesson)}));
      bindPractice(this.root,{lesson,progress:this.progress,onStatus:()=>this.storageStatus(),onRerender:()=>{this.render(this.lessonPath(topic,lesson,step));const field=this.root.querySelector('#practice-response');field?.focus?.({preventScroll:true});field?.scrollIntoView?.({block:'center',behavior:'instant'});}});
      $('#learning-star').onclick = e => {
        if(focusedCarb&&!liveCarb())return;
        if(!liveLesson())return;
        const starred = !this.progress.data.records[lesson.id]?.starred;
        if(this.recordLesson(lesson.id,{starred})===null)return; e.currentTarget.setAttribute('aria-pressed',String(starred)); e.currentTarget.textContent=starred?'★ 已收藏':'☆ 收藏'; this.storageStatus();
      };
      if ($('#learning-lactose-site')) {
        const details=$('#lactose-site-workbench-details');let disposed=false,disposeLibrary=null;
        if(!lactoseLibraryDetailsByOwner.has(this.progress))lactoseLibraryDetailsByOwner.set(this.progress,new Map());
        const detailDrafts=lactoseLibraryDetailsByOwner.get(this.progress);
        if(detailDrafts.has(lesson.id))details.open=detailDrafts.get(lesson.id);
        const openLibrary=()=>{if(!disposed&&this.renderEpoch===epoch&&details.open&&!disposeLibrary)disposeLibrary=mountElectronLibrary($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id});};
        details.ontoggle=()=>{if(disposed||this.renderEpoch!==epoch)return;detailDrafts.set(lesson.id,details.open);openLibrary();};
        openLibrary();
        const disposeSite=mountLactoseSiteLab($('#learning-lactose-site'),{draftOwner:this.progress,onSaveSummary:summary=>disposed?false:saveSummary(summary),onJumpWorkbench:()=>{
          if(disposed||this.renderEpoch!==epoch)return;
          details.open=true;openLibrary();const target=$('#lactose-existing-workbench');target?.focus?.({preventScroll:true});target?.scrollIntoView?.({block:'start',behavior:'instant'});
        }});
        this.disposals.push(()=>{detailDrafts.set(lesson.id,details.open);disposed=true;details.ontoggle=null;disposeSite();disposeLibrary?.();});
      }
      if ($('#learning-experiment') && lesson.activity?.id==='lipid-atlas') {
        const container=$('#learning-experiment');
        container.innerHTML='<p role="status">正在載入脂質教材…</p>';
        import('./lipid-atlas.js').then(({mountLipidAtlas})=>{
          if(!liveLesson())return;
          const dispose=mountLipidAtlas(container,'lipid-atlas',{draftOwner:this.progress,stateKey:lesson.id,currentLessonId:lesson.id,startView:lesson.activity.startView,onSaveSummary:saveSummary});
          if(typeof dispose==='function')this.disposals.push(dispose);
        }).catch(()=>{
          if(liveLesson())container.innerHTML='<p role="status">脂質教材暫時無法載入，請稍後重新整理。仍可閱讀原理、作答與保存筆記。</p>';
        });
      }
      if ($('#learning-experiment') && lesson.activity?.id==='human-lactase-evidence') {
        this.disposals.push(mountLactaseLab($('#learning-experiment'),{draftOwner:this.progress,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='sugar-chair-foundations') {
        this.disposals.push(mountSugarChairLab($('#learning-experiment'),{draftOwner:this.progress,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='protein-structure-evidence') {
        this.disposals.push(mountProteinStructureLab($('#learning-experiment'),{draftOwner:this.progress,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='rheology-flow-evidence') {
        this.disposals.push(mountRheologyLab($('#learning-experiment'),{draftOwner:this.progress,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===COCOA_STRUCTURE_LAB_ID) {
        this.disposals.push(mountCocoaStructureEvidence($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,startView:lesson.activity.startView,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===BIOTICS_LAB_ID) {
        this.disposals.push(mountBioticsEvidence($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,startCase:'live-culture',onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===MAILLARD_STORAGE_LAB_ID) {
        this.disposals.push(mountMaillardStorageLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===SOY_FERMENTATION_LAB_ID) {
        this.disposals.push(mountSoyFermentationLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===FERMENTATION_REDOX_LAB_ID) {
        this.disposals.push(mountFermentationRedoxLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='processing-package-transport') {
        this.disposals.push(mountPackageTransportLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary,reviewHref:this.base+'/review'}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===EVAPORATION_BALANCE_ID) {
        this.disposals.push(mountEvaporationBalanceLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===THERMAL_SIZE_LAB_ID) {
        this.disposals.push(mountThermalSizeLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===PROTEIN_QUALITY_LAB_ID) {
        this.disposals.push(mountProteinQualityLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='micro-ros-defense') {
        this.disposals.push(mountRosDefenseLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='processing-osmotic-driving') {
        this.disposals.push(mountOsmoticDrivingLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary,reviewHref:this.base+'/review'}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='natto-ammonia-evidence') {
        this.disposals.push(mountNattoAmmoniaLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='injured-cell-evidence') {
        this.disposals.push(mountInjuredCellLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='heterocycle-origin') {
        this.disposals.push(mountHeterocycleOriginLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='radical-ledger') {
        this.disposals.push(mountRadicalLedgerLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='protein-charge-curve') {
        this.disposals.push(mountProteinChargeLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='spore-survival') {
        this.disposals.push(mountSporeSurvivalLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='moisture-basis-ledger') {
        this.disposals.push(mountMoistureBasisLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='dryer-air-ledger') {
        this.disposals.push(mountDryerAirLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='hurdle-interaction-table') {
        this.disposals.push(mountHurdleTableLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='illness-mechanism-sort') {
        this.disposals.push(mountIllnessMechanismLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='thermal-resistance-chain') {
        this.disposals.push(mountThermalResistanceLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='browning-comparison') {
        this.disposals.push(mountBrowningComparisonLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='unsaponifiable-fraction') {
        this.disposals.push(mountUnsaponifiableLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='poultry-contamination') {
        this.disposals.push(mountPoultryContaminationLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='fermentation-physical-state-reasoning') {
        this.disposals.push(mountFermentationStateLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='drying-integrated-reasoning') {
        this.disposals.push(mountDryingChainLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='package-functions-reasoning') {
        this.disposals.push(mountPackageFunctionsLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='mn-defense-evidence') {
        this.disposals.push(mountMnDefenseLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='canned-food-cold-region-evidence') {
        this.disposals.push(mountColdRegionLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='ethanol-partition-reasoning') {
        this.disposals.push(mountEthanolPartitionLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='pigment-joint-evidence') {
        this.disposals.push(mountPigmentJointLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='seafood-hazard-reasoning') {
        this.disposals.push(mountSeafoodHazardLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='miso-salt-reasoning') {
        this.disposals.push(mountMisoSaltLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='cheese-process-reasoning') {
        this.disposals.push(mountCheeseProcessLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='malting-beer-reasoning') {
        this.disposals.push(mountMaltingBeerLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='precision-fermentation-reasoning') {
        this.disposals.push(mountPrecisionFermentationLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='feedback-inhibition-reasoning') {
        this.disposals.push(mountFeedbackInhibitionLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='competitive-exclusion-reasoning') {
        this.disposals.push(mountCompetitiveExclusionLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='amino-stereo-practice') {
        this.disposals.push(mountAminoStereoLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='hydrolysis-identifiability') {
        this.disposals.push(mountHydrolysisIdentifiabilityLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='protein-quality-axes') {
        this.disposals.push(mountProteinQualityAxesLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='resveratrol-evidence') {
        this.disposals.push(mountResveratrolEvidenceLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='nutrient-retention') {
        this.disposals.push(mountNutrientRetentionLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveWorkbench}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='glycoside-absorption') {
        const saveGlycoside=summary=>{
          if(!liveLesson())return false;
          const existing=learningNoteDraft(this.progress,lesson.id)?.note??this.noteBase??'';
          if(!existing.includes(summary))return saveSummary(summary);
          // Verify the current persisted note even for a duplicate; an old session's
          // success must not hide a deletion, a storage failure, or a remote edit.
          const saved=saveLearningNote(this.progress,lesson.id,existing,{baseNote:this.noteBase});
          this.updateLessonNoteStatus(saved,lesson.id,{explicit:true});return saved;
        };
        this.disposals.push(mountGlycosideAbsorptionLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveGlycoside}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='lipid-cleavage-ledger') {
        this.disposals.push(mountLipidCleavageLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='fermentation-comparison-design') {
        this.disposals.push(mountFermentationComparisonLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='garlic-reaction-ledger') {
        this.disposals.push(mountGarlicReactionLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='dna-repair-evidence') {
        this.disposals.push(mountDnaRepairLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='lyoprotectant-storage-evidence') {
        this.disposals.push(mountLyoprotectantStorageLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='protein-solvent-evidence') {
        this.disposals.push(mountProteinSolventLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='protein-hydration-evidence') {
        this.disposals.push(mountProteinHydrationLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary,reviewHref:this.base+'/review'}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===PHAGE_LAB_ID) {
        this.disposals.push(mountPhageLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===MICRO_CELL_LAB_ID) {
        this.disposals.push(mountMicroCellLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===FLAVONOID_LAB_ID) {
        this.disposals.push(mountFlavonoidStructureLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===MICRO_RISK_LAB_ID) {
        this.disposals.push(mountMicroRiskLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===GROWTH_ESTIMATION_LAB_ID) {
        this.disposals.push(mountGrowthEstimationLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===RESIDENCE_TIME_LAB_ID) {
        this.disposals.push(mountResidenceTimeLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===THERMAL_PROCESS_COMPARISON_LAB_ID) {
        this.disposals.push(mountThermalProcessComparisonLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===BLANCHING_EVIDENCE_LAB_ID) {
        this.disposals.push(mountBlanchingEvidenceLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===NITROSATION_LAB_ID) {
        this.disposals.push(mountNitrosationLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===SAKE_LAB_ID) {
        this.disposals.push(mountSakeFermentationLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary,reviewHref:this.base+'/review'}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===MICRO_ENZYME_LAB_ID) {
        this.disposals.push(mountMicrobialEnzymeLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary,reviewHref:this.base+'/review'}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===EXTRUSION_LAB_ID) {
        this.disposals.push(mountExtrusionLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary,reviewHref:this.base+'/review'}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===CANNING_HEADSPACE_LAB_ID) {
        this.disposals.push(mountCanningHeadspaceLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary,reviewHref:this.base+'/review'}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===XYLAN_LAB_ID) {
        this.disposals.push(mountXylanXylitolLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary,reviewHref:this.base+'/review',onOpenStructure:()=>{if(!liveLesson())return false;this.onActivity({type:'reaction',id:'pentose-furfural-dehydration'},this.lessonPath(topic,lesson,step));return true;}}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===QPCR_LAB_ID) {
        this.disposals.push(mountQpcrLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===RICE_MILLING_LAB_ID) {
        this.disposals.push(mountRiceMillingLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===OLEATE_OXIDATION_LAB_ID) {
        this.disposals.push(mountOleateOxidationLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===FREEZE_COLLAPSE_LAB_ID) {
        this.disposals.push(mountFreezeCollapseLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===OUTBREAK_LAB_ID) {
        this.disposals.push(mountOutbreakEvidenceLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===MEAT_MAP_LAB_ID) {
        this.disposals.push(mountMeatMapLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===SUPERCRITICAL_CO2_LAB_ID) {
        this.disposals.push(mountSupercriticalCo2Lab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id===MEMBRANE_BALANCE_LAB_ID) {
        this.disposals.push(mountMembraneBalanceLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='tag-hydrolysis') {
        this.disposals.push(mountTagHydrolysisLab($('#learning-experiment'),{draftOwner:this.progress,onSaveSummary:saveSummary}));
      }
      if ($('#learning-experiment') && lesson.activity?.id==='hfcs-process-ledger') {
        this.disposals.push(mountHfcsProcessLab($('#learning-experiment'),lesson.activity.id,{draftOwner:this.progress,onSaveSummary:saveSummary,sources:this.course.sources,onOpenActivity:activity=>{
          if(!liveLesson())return false;
          this.onActivity(activity,this.lessonPath(topic,lesson,step));return true;
        }}));
      }
      if ($('#learning-experiment') && lesson.activity?.id!=='lipid-atlas' && !$('#learning-lactose-site') && lesson.activity?.id!=='human-lactase-evidence' && lesson.activity?.id!=='sugar-chair-foundations' && lesson.activity?.id!=='hfcs-process-ledger' && lesson.activity?.id!=='tag-hydrolysis' && lesson.activity?.id!=='rheology-flow-evidence' && lesson.activity?.id!==COCOA_STRUCTURE_LAB_ID && lesson.activity?.id!==BIOTICS_LAB_ID && lesson.activity?.id!==MAILLARD_STORAGE_LAB_ID && lesson.activity?.id!==SOY_FERMENTATION_LAB_ID && lesson.activity?.id!==FERMENTATION_REDOX_LAB_ID && lesson.activity?.id!==GROWTH_ESTIMATION_LAB_ID && lesson.activity?.id!==MICRO_RISK_LAB_ID && lesson.activity?.id!==FLAVONOID_LAB_ID && lesson.activity?.id!==MICRO_CELL_LAB_ID && lesson.activity?.id!==PHAGE_LAB_ID && lesson.activity?.id!==THERMAL_SIZE_LAB_ID && lesson.activity?.id!==EVAPORATION_BALANCE_ID && lesson.activity?.id!=='processing-package-transport' && lesson.activity?.id!=='protein-hydration-evidence' && lesson.activity?.id!=='processing-osmotic-driving' && lesson.activity?.id!=='micro-ros-defense' && lesson.activity?.id!=='dna-repair-evidence' && lesson.activity?.id!=='garlic-reaction-ledger' && lesson.activity?.id!=='fermentation-comparison-design' && lesson.activity?.id!=='lipid-cleavage-ledger' && lesson.activity?.id!=='natto-ammonia-evidence' && lesson.activity?.id!=='injured-cell-evidence' && lesson.activity?.id!=='heterocycle-origin' && lesson.activity?.id!=='radical-ledger' && lesson.activity?.id!=='protein-charge-curve' && lesson.activity?.id!=='spore-survival' && lesson.activity?.id!=='moisture-basis-ledger' && lesson.activity?.id!=='dryer-air-ledger' && lesson.activity?.id!=='hurdle-interaction-table' && lesson.activity?.id!=='illness-mechanism-sort' && lesson.activity?.id!=='thermal-resistance-chain' && lesson.activity?.id!=='glycoside-absorption' && lesson.activity?.id!=='browning-comparison' && lesson.activity?.id!=='unsaponifiable-fraction' && lesson.activity?.id!=='poultry-contamination' && lesson.activity?.id!=='nutrient-retention' && lesson.activity?.id!=='resveratrol-evidence' && lesson.activity?.id!=='amino-stereo-practice' && lesson.activity?.id!=='hydrolysis-identifiability' && lesson.activity?.id!=='protein-quality-axes' && lesson.activity?.id!=='precision-fermentation-reasoning' && lesson.activity?.id!=='feedback-inhibition-reasoning' && lesson.activity?.id!=='competitive-exclusion-reasoning' && lesson.activity?.id!=='cheese-process-reasoning' && lesson.activity?.id!=='malting-beer-reasoning' && lesson.activity?.id!=='seafood-hazard-reasoning' && lesson.activity?.id!=='miso-salt-reasoning' && lesson.activity?.id!=='ethanol-partition-reasoning' && lesson.activity?.id!=='pigment-joint-evidence' && lesson.activity?.id!=='mn-defense-evidence' && lesson.activity?.id!=='canned-food-cold-region-evidence' && lesson.activity?.id!=='package-functions-reasoning' && lesson.activity?.id!=='drying-integrated-reasoning' && lesson.activity?.id!=='fermentation-physical-state-reasoning' && lesson.activity?.id!=='protein-solvent-evidence' && lesson.activity?.id!=='lyoprotectant-storage-evidence' && lesson.activity?.id!==PROTEIN_QUALITY_LAB_ID && lesson.activity?.id!==RESIDENCE_TIME_LAB_ID && lesson.activity?.id!==THERMAL_PROCESS_COMPARISON_LAB_ID && lesson.activity?.id!==BLANCHING_EVIDENCE_LAB_ID && lesson.activity?.id!==MEMBRANE_BALANCE_LAB_ID && lesson.activity?.id!==SUPERCRITICAL_CO2_LAB_ID && lesson.activity?.id!==MEAT_MAP_LAB_ID && lesson.activity?.id!==OUTBREAK_LAB_ID && lesson.activity?.id!==FREEZE_COLLAPSE_LAB_ID && lesson.activity?.id!==NITROSATION_LAB_ID && lesson.activity?.id!==OLEATE_OXIDATION_LAB_ID && lesson.activity?.id!==RICE_MILLING_LAB_ID && lesson.activity?.id!==SAKE_LAB_ID && lesson.activity?.id!==MICRO_ENZYME_LAB_ID && lesson.activity?.id!==EXTRUSION_LAB_ID && lesson.activity?.id!==CANNING_HEADSPACE_LAB_ID && lesson.activity?.id!==XYLAN_LAB_ID && lesson.activity?.id!==QPCR_LAB_ID && lesson.activity?.id!=='protein-structure-evidence') { const mount=lesson.activity.id===YOGURT_LAB_ID?mountYogurtLab:SENSORY_EXPERIMENT_IDS.includes(lesson.activity.id)?mountSensoryLab:lesson.activity.id===EMULSION_LAB_ID?mountEmulsionLab:lesson.activity.id===FOOD_ANALYSIS_ID?mountFoodAnalysisLab:lesson.activity.id===STARCH_STRUCTURE_LAB_ID?mountStarchStructureLab:lesson.activity.id===STARCH_DATA_LAB_ID?mountStarchDataLab:lesson.activity.id===FRYING_LAB_ID?mountFryingDataLab:ELECTRON_LIBRARY_IDS.includes(lesson.activity.id)?mountElectronLibrary:ELECTRON_WORKBENCH_IDS.includes(lesson.activity.id)?mountElectronWorkbench:ENZYME_KINETICS_IDS.includes(lesson.activity.id)?mountEnzymeKinetics:PEPTIDE_EXPERIMENT_IDS.includes(lesson.activity.id)?mountPeptideExperiment:AMINO_ACID_EXPERIMENT_IDS.includes(lesson.activity.id)?mountAminoAcidExperiment:OIL_REFINING_EXPERIMENT_IDS.includes(lesson.activity.id)?mountOilRefiningExperiment:PSYCHROMETRIC_EXPERIMENT_IDS.includes(lesson.activity.id)?mountPsychrometricExperiment:DRYING_RATE_EXPERIMENT_IDS.includes(lesson.activity.id)?mountDryingRateExperiment:REFRIGERATION_EXPERIMENT_IDS.includes(lesson.activity.id)?mountRefrigerationExperiment:lesson.activity.id===HEAT_PENETRATION_ID?mountHeatPenetrationLab:THERMAL_HISTORY_EXPERIMENT_IDS.includes(lesson.activity.id)?mountThermalHistoryExperiment:MICROBIOLOGY_EXPERIMENT_IDS.includes(lesson.activity.id)?mountMicrobiologyExperiment:PROCESSING_EXPERIMENT_IDS.includes(lesson.activity.id)?mountProcessingExperiment:lesson.activity.id===SORPTION_LAB_ID?mountSorptionDataLab:COLLOID_EXPERIMENT_IDS.includes(lesson.activity.id)?mountColloidExperiment:lesson.activity.id==='lipid-sites'?mountLipidSites:WATER_PHASE_IDS.includes(lesson.activity.id)?mountWaterPhaseExperiment:DEPTH_EXPERIMENT_IDS.includes(lesson.activity.id)?mountDepthExperiment:lesson.activity.id===MICRO_EVIDENCE_ID?mountMicroEvidenceLab:lesson.activity.id===CALIBRATION_LAB_ID?mountCalibrationLab:lesson.activity.id===PIGMENT_LAB_ID?mountPigmentLab:lesson.activity.id===VITAMIN_C_LAB_ID?mountVitaminCLab:mountExperiment;const dispose = mount($('#learning-experiment'),lesson.activity.id,PEPTIDE_EXPERIMENT_IDS.includes(lesson.activity.id)||ELECTRON_WORKBENCH_IDS.includes(lesson.activity.id)||ELECTRON_LIBRARY_IDS.includes(lesson.activity.id)||ENZYME_KINETICS_IDS.includes(lesson.activity.id)||lesson.activity.id===SORPTION_LAB_ID||lesson.activity.id===STARCH_DATA_LAB_ID||THERMAL_HISTORY_EXPERIMENT_IDS.includes(lesson.activity.id)||PSYCHROMETRIC_EXPERIMENT_IDS.includes(lesson.activity.id)||DRYING_RATE_EXPERIMENT_IDS.includes(lesson.activity.id)||REFRIGERATION_EXPERIMENT_IDS.includes(lesson.activity.id)||MICROBIOLOGY_EXPERIMENT_IDS.includes(lesson.activity.id)?{draftOwner:this.progress,draftKey:lesson.id}:lesson.activity.id===FRYING_LAB_ID?{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}:lesson.activity.id==='lipid-sites'?{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}:lesson.activity.id===YOGURT_LAB_ID?{draftOwner:this.progress,draftKey:lesson.id,startStep:lesson.id==='protein-yogurt-acid-gel'?'evidence':lesson.id==='micro-fermented-milk-evidence'?'explain':'cause',onSaveSummary:saveSummary,reviewHref:this.base+'/review',onOpenStructure:()=>this.onActivity({type:'reaction',id:'lactose-hydrolysis'},this.lessonPath(topic,lesson,step))}:SENSORY_EXPERIMENT_IDS.includes(lesson.activity.id)?{draftOwner:this.progress,draftKey:lesson.id,startStep:lesson.id==='flavor-taste-evidence'?'threshold':lesson.id==='flavor-odor-activity'?'compare':'basis',onSaveSummary:saveSummary,reviewHref:this.base+'/review'}:lesson.activity.id===EMULSION_LAB_ID?{draftOwner:this.progress,draftKey:lesson.id,startStep:lesson.activity.startStep,onSaveSummary:saveSummary,reviewHref:this.base+'/review'}:lesson.activity.id===FOOD_ANALYSIS_ID?{draftOwner:this.progress,draftKey:lesson.id,startStep:lesson.id==='analysis-recovery-matrix'?4:lesson.id==='analysis-calibration-chain'?1:0,onSaveSummary:saveSummary,reviewHref:this.base+'/review'}:lesson.activity.id===HEAT_PENETRATION_ID?{draftOwner:this.progress,draftKey:lesson.id,startStep:lesson.id==='proc-heat-penetration-scale'?'scale':lesson.id==='proc-heat-penetration-effects'?'effect':'profile',onSaveSummary:saveSummary,reviewHref:'#process/review'}:lesson.activity.id===STARCH_STRUCTURE_LAB_ID?{draftOwner:this.progress,onSaveSummary:saveSummary,onOpenLinear3D:()=>this.onActivity({type:'reaction',id:'starch-alpha-amylase-g5-single-cut'},this.lessonPath(topic,lesson,step))}:lesson.activity.id===MICRO_EVIDENCE_ID?{draftOwner:this.progress,draftKey:lesson.id,startStep:lesson.id==='micro-pcr-control-evidence'?'controls':lesson.id==='micro-isolate-confirmation'?'conclusion':'count',startConclusionCase:lesson.id==='micro-isolate-confirmation'?'isolate':undefined,onSaveSummary:saveSummary,reviewHref:'#micro/review'}:lesson.activity.id===CALIBRATION_LAB_ID?{draftOwner:this.progress,draftKey:lesson.id,startStep:lesson.id==='analysis-validation-prediction'?'validate':lesson.id==='analysis-calibration-uncertainty'?'uncertainty':'fit',onSaveSummary:saveSummary,reviewHref:this.base+'/review'}:lesson.activity.id===PIGMENT_LAB_ID?{draftOwner:this.progress,draftKey:lesson.id,startStep:lesson.activity.startStep,onSaveSummary:saveSummary,reviewHref:this.base+'/review'}:lesson.activity.id===VITAMIN_C_LAB_ID?{draftOwner:this.progress,draftKey:lesson.id,startStep:lesson.activity.startStep,onSaveSummary:saveSummary,reviewHref:this.base+'/review'}:undefined); if (typeof dispose === 'function') this.disposals.push(dispose); }
      if ($('#learning-lipid-products')) this.disposals.push(mountLipidProducts($('#learning-lipid-products'),{draftOwner:this.progress,draftKey:lesson.id,onSaveSummary:saveSummary}));
      if ($('#learning-open-activity')) $('#learning-open-activity').onclick = () => {if(focusedCarb&&!liveCarb())return;this.onActivity(lesson.activity, this.lessonPath(topic,lesson,step));};
      if ($('#learning-reveal')) $('#learning-reveal').onclick = e => { $('#learning-case-explanation').hidden=false; e.currentTarget.hidden=true; };
      this.root.querySelectorAll('[data-quiz-answer]').forEach(el => el.onclick = () => {
        if(focusedCarb&&!liveCarb())return;
        if(!liveLesson())return;
        let quiz=quizRecordState(this.subject.id,lesson,this.progress.data.records);
        if(quiz.special){
          if(!this.progress.refresh()&&!this.progress.locked){this.storageStatus();return;}
          quiz=quizRecordState(this.subject.id,lesson,this.progress.data.records);
          if(quiz.blocked){this.onToast(quiz.versionMismatch?'題目資料版本不一致，請重新整理後再作答。':'題目記錄位置已被既有資料使用；未覆寫。');return;}
        }
        if(this.recordLesson(quiz.key,quiz.special?{answer:Number(el.dataset.quizAnswer),note:quiz.marker}:{answer:Number(el.dataset.quizAnswer)})===null)return;
        this.root.querySelectorAll('[data-quiz-answer]').forEach(b => b.setAttribute('aria-pressed',String(b===el)));
        $('#learning-answer').innerHTML=this.answerFeedback(lesson,quizRecordState(this.subject.id,lesson,this.progress.data.records).record); this.storageStatus();
      });
      if ($('#learning-answer')) $('#learning-answer').onclick = e => {
        if(focusedCarb&&!liveCarb())return;
        if(!liveLesson())return;
        if (!e.target.closest('[data-reset-answer]')) return;
        let quiz=quizRecordState(this.subject.id,lesson,this.progress.data.records);
        if(quiz.special){
          if(!this.progress.refresh()&&!this.progress.locked){this.storageStatus();return;}
          quiz=quizRecordState(this.subject.id,lesson,this.progress.data.records);
          if(quiz.blocked){this.onToast(quiz.versionMismatch?'題目資料版本不一致，請重新整理後再作答。':'題目記錄位置已被既有資料使用；未覆寫。');return;}
        }
        if(this.recordLesson(quiz.key,{answer:undefined})===null)return;
        this.root.querySelectorAll('[data-quiz-answer]').forEach(b=>b.setAttribute('aria-pressed','false'));
        $('#learning-answer').innerHTML='';this.storageStatus();
        this.root.querySelector('[data-quiz-answer]')?.focus();
      };
      if ($('#learning-note')) $('#learning-note').oninput = e => {
        if(focusedCarb){if(liveCarb())this.saveCarbNote(e.target.value);return;}
        if(liveLesson())this.updateLessonNoteStatus(saveLearningNote(this.progress,lesson.id,e.target.value,{baseNote:this.noteBase}),lesson.id);
      };
      if($('#learning-note-retry'))$('#learning-note-retry').onclick=()=>{if(focusedCarb){if(liveCarb())this.saveCarbNote($('#learning-note').value,{explicit:true});}else if(liveLesson())this.updateLessonNoteStatus(saveLearningNote(this.progress,lesson.id,$('#learning-note').value,{baseNote:this.noteBase}),lesson.id,{explicit:true});};
    }
    if ($('#learning-export')) $('#learning-export').onclick = () => {this.progress.refresh?.();this.storageStatus();this.onExport(this.subject.filename+'.json',JSON.stringify(this.progress.data,null,2),'application/json');};
    if ($('#learning-export-raw')) $('#learning-export-raw').onclick = () => this.onExport(this.subject.filename+'-original.txt',this.progress.raw ?? '');
    if ($('#learning-import')) {
      const epoch=this.renderEpoch;
      $('#learning-import').onclick=()=>$('#learning-import-file').click();
      $('#learning-import-file').onchange=async e=>{
        const file=e.target.files[0]; if(!file)return;
        try {
          if(file.size>MAX_LEARNING_IMPORT_BYTES)throw new Error('學習紀錄檔案超過 32 MB。');
          this.progress.merge(JSON.parse(await file.text()));
          // The original subject owns the import, but only its current view may repaint.
          if(epoch===this.renderEpoch){this.render(this.base+'/review');this.onToast('已合併學習紀錄；既有作答優先，尚未建立的推理練習可補入。');}
        }
        catch(error){if(epoch===this.renderEpoch)this.onToast('無法匯入：'+error.message);} finally {if(e.target)e.target.value='';}
      };
    }
  }
  appendActivityNote(id,summary,{baseNote}={}) {
    if(!allLessons(this.course).some(entry=>entry.lesson.id===id)||typeof summary!=='string'||!summary.trim())throw new Error('計算摘要或課題無效，尚未保存。');
    try{
      const saved=appendLearningNoteSummary(this.progress,id,summary,{baseNote});
      if(this.updateLessonNoteStatus)this.updateLessonNoteStatus(saved,id,{explicit:true});else this.storageStatus();
      return saved;
    }catch(error){if(this.updateLessonNoteStatus)this.updateLessonNoteStatus(null,id,{explicit:true});else this.storageStatus();throw error;}
  }
  recordLesson(id,change) {try{return this.progress.record(id,change);}catch(error){this.progress.error=error.message;this.onToast(error.message);this.storageStatus();return null;}}
  storageStatus() { const el=this.root.querySelector('#learning-storage-status'); if(el)el.textContent=this.noteExportMessage()|| (this.isFocusedCarb()&&this.carbNoteDrafts.has(CARB_FOCUS_ID)?'本題筆記尚未保存；關頁前請先複製。':this.progress.error || '進度已保存於此瀏覽器'); }
}
