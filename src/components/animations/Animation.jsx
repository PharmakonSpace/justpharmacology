import { lazy, Suspense } from 'react';
import '../../styles/animation.css';

// Each simulator is downloaded only when it is opened.
const DrugReceptor = lazy(() => import('./DrugReceptor'));
const ADME = lazy(() => import('./ADME'));
const AgonistAntagonist = lazy(() => import('./AgonistAntagonist'));
const AbsorptionAnimation = lazy(() => import('./AbsorptionAnimation'));
const Spikes = lazy(() => import('./spikes'));
const Soler = lazy(() => import('./soler'));
const Biopsychosocial = lazy(() => import('./biopsychosocial'));
const CarlRogers = lazy(() => import('./CarlRogers'));
const PsychologicalFirstAid = lazy(() => import('./PsychologicalFirstAid'));
const ClinicalCommunicationAnimation = lazy(() => import('./ClinicalCommunicationAnimation'));
const ClinicalReflectiveLogAnimation = lazy(() => import('./ClinicalReflectiveLogAnimation'));
const HumanVisionAnimation = lazy(() => import('./HumanVisionAnimation'));
const ClinicalCommunicationNoiseAnimation = lazy(() => import('./ClinicalCommunicationNoiseAnimation'));
const ClinicalQuestioningTrapsAnimation = lazy(() => import('./ClinicalQuestioningTrapsAnimation'));
const AnatomicalPositionPlanesAnimation = lazy(() => import('./AnatomicalPositionPlanesAnimation'));
const HearingStructureAndPhysiologyAnimation = lazy(() => import('./HearingStructureAndPhysiologyAnimation'));
const StressAppraisalCopingAnimation = lazy(() => import('./StressAppraisalCopingAnimation'));
const HealthBeliefModelAnimation = lazy(() => import('./HealthBeliefModelAnimation'));
const PersonalityAndHealthAnimation = lazy(() => import('./PersonalityAndHealthAnimation'));
const PsychologicalDisordersInHealthcareAnimation = lazy(() => import('./PsychologicalDisordersInHealthcareAnimation'));
const IllnessPerceptionAndPainAnimation = lazy(() => import('./IllnessPerceptionAndPainAnimation'));
const HealthMotivationAndBehaviorChangeAnimation = lazy(() => import('./HealthMotivationAndBehaviorChangeAnimation'));
const MindBodyIllnessPerceptionAnimation = lazy(() => import('./MindBodyIllnessPerceptionAnimation'));
const ClinicalDocumentationEthicsAnimation = lazy(() => import('./ClinicalDocumentationEthicsAnimation'));
const TranstheoreticalModelAdherenceAnimation = lazy(() => import('./TranstheoreticalModelAdherenceAnimation'));

function pickAnimation(type) {
  const normalizedType = type ? type.toLowerCase().trim() : '';

  if (normalizedType === 'absorption') return <AbsorptionAnimation />;
  if (normalizedType === 'adme') return <ADME />;
  if (normalizedType === 'agonist-antagonist') return <AgonistAntagonist />;
  if (normalizedType === 'spikes') return <Spikes />;
  if (normalizedType === 'soler') return <Soler />;
  if (normalizedType === 'biopsychosocial') return <Biopsychosocial />;
  if (normalizedType === 'carl-rogers-client-centered' || normalizedType === 'carl-rogers' || normalizedType === 'rogers') {
    return <CarlRogers />;
  }
  if (normalizedType === 'psychological-first-aid' || normalizedType === 'pfa') {
    return <PsychologicalFirstAid />;
  }
  if (
    normalizedType === 'clinical-communication-frameworks' ||
    normalizedType === 'clinical-communication' ||
    normalizedType === 'communication-frameworks'
  ) {
    return <ClinicalCommunicationAnimation />;
  }
  if (
    normalizedType === 'clinical-reflective-log' ||
    normalizedType === 'reflective-log' ||
    normalizedType === 'clinical-reflection'
  ) {
    return <ClinicalReflectiveLogAnimation />;
  }
  if (
    normalizedType === 'clinical-communication-noise' ||
    normalizedType === 'communication-noise' ||
    normalizedType === 'noise'
  ) {
    return <ClinicalCommunicationNoiseAnimation />;
  }
  if (
    normalizedType === 'clinical-questioning-traps' ||
    normalizedType === 'questioning-traps' ||
    normalizedType === 'questioning'
  ) {
    return <ClinicalQuestioningTrapsAnimation />;
  }
  if (
    normalizedType === 'anatomical-position-planes' ||
    normalizedType === 'anatomical-position' ||
    normalizedType === 'body-planes' ||
    normalizedType === 'directional-terms'
  ) {
    return <AnatomicalPositionPlanesAnimation />;
  }
  if (
    normalizedType === 'hearing-structure-and-physiology' ||
    normalizedType === 'hearing-structure' ||
    normalizedType === 'hearing-physiology' ||
    normalizedType === 'hearing' ||
    normalizedType === 'ear'
  ) {
    return <HearingStructureAndPhysiologyAnimation />;
  }
  if (
    normalizedType === 'stress-appraisal-coping' ||
    normalizedType === 'stress-appraisal' ||
    normalizedType === 'stress-coping'
  ) {
    return <StressAppraisalCopingAnimation />;
  }
  if (
    normalizedType === 'health-belief-model' ||
    normalizedType === 'hbm'
  ) {
    return <HealthBeliefModelAnimation />;
  }
  if (
    normalizedType === 'personality-and-health' ||
    normalizedType === 'personality'
  ) {
    return <PersonalityAndHealthAnimation />;
  }
  if (
    normalizedType === 'psychological-disorders-in-healthcare' ||
    normalizedType === 'psychological-disorders'
  ) {
    return <PsychologicalDisordersInHealthcareAnimation />;
  }
  if (
    normalizedType === 'illness-perception-and-pain' ||
    normalizedType === 'pain-psychology' ||
    normalizedType === 'gate-control'
  ) {
    return <IllnessPerceptionAndPainAnimation />;
  }
  if (
    normalizedType === 'health-motivation-and-behavior-change' ||
    normalizedType === 'health-motivation'
  ) {
    return <HealthMotivationAndBehaviorChangeAnimation />;
  }
  if (
    normalizedType === 'mind-body-illness-perception' ||
    normalizedType === 'mind-body-map'
  ) {
    return <MindBodyIllnessPerceptionAnimation />;
  }
  if (
    normalizedType === 'clinical-documentation-and-ethics' ||
    normalizedType === 'clinical-documentation' ||
    normalizedType === 'soap-notes'
  ) {
    return <ClinicalDocumentationEthicsAnimation />;
  }
  if (
    normalizedType === 'transtheoretical-model' ||
    normalizedType === 'behaviour-change-adherence' ||
    normalizedType === 'relapse-prevention'
  ) {
    return <TranstheoreticalModelAdherenceAnimation />;
  }
  if (
    normalizedType === 'human-vision' ||
    normalizedType === 'vision' ||
    normalizedType === 'eye' ||
    normalizedType === 'visual-pathway'
  ) {
    return <HumanVisionAnimation />;
  }
  if (
    normalizedType === 'routes-of-drug-administration' ||
    normalizedType === 'routes' ||
    normalizedType === 'drug-administration'
  ) {
    return <AbsorptionAnimation />;
  }
  if (
    normalizedType === 'introduction-to-pharmacology' ||
    normalizedType === 'intro-pharmacology'
  ) {
    return <DrugReceptor />;
  }

  return <DrugReceptor />;
}

export default function Animation({ type }) {
  return (
    <Suspense fallback={<div className="page-loading" role="status">Loading simulator…</div>}>
      {pickAnimation(type)}
    </Suspense>
  );
}
