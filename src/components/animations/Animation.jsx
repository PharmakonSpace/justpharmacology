import DrugReceptor from './DrugReceptor';
import ADME from './ADME';
import AgonistAntagonist from './AgonistAntagonist';
import AbsorptionAnimation from './AbsorptionAnimation';
import Spikes from './spikes';
import Soler from './soler';
import Biopsychosocial from './biopsychosocial';
import CarlRogers from './CarlRogers';
import PsychologicalFirstAid from './PsychologicalFirstAid';
import ClinicalCommunicationAnimation from './ClinicalCommunicationAnimation';
import ClinicalReflectiveLogAnimation from './ClinicalReflectiveLogAnimation';
import HumanVisionAnimation from './HumanVisionAnimation';
import ClinicalCommunicationNoiseAnimation from './ClinicalCommunicationNoiseAnimation';
import ClinicalQuestioningTrapsAnimation from './ClinicalQuestioningTrapsAnimation';
import AnatomicalPositionPlanesAnimation from './AnatomicalPositionPlanesAnimation';
import HearingStructureAndPhysiologyAnimation from './HearingStructureAndPhysiologyAnimation';
import StressAppraisalCopingAnimation from './StressAppraisalCopingAnimation';
import HealthBeliefModelAnimation from './HealthBeliefModelAnimation';
import PersonalityAndHealthAnimation from './PersonalityAndHealthAnimation';
import PsychologicalDisordersInHealthcareAnimation from './PsychologicalDisordersInHealthcareAnimation';
import IllnessPerceptionAndPainAnimation from './IllnessPerceptionAndPainAnimation';
import HealthMotivationAndBehaviorChangeAnimation from './HealthMotivationAndBehaviorChangeAnimation';
import MindBodyIllnessPerceptionAnimation from './MindBodyIllnessPerceptionAnimation';
import ClinicalDocumentationEthicsAnimation from './ClinicalDocumentationEthicsAnimation';
import TranstheoreticalModelAdherenceAnimation from './TranstheoreticalModelAdherenceAnimation';


export default function Animation({ type }) {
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
