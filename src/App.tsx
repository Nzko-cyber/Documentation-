import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import {
  Home,
  Overview,
  Introduction,
  UseCase,
  CreateProject,
  CreateFolder,
  DataConnectionIntro,
  OpenDataConnection,
  ConfigureDataConnectionDetails,
  ConfigureDataSync,
  TransformingIntro,
  CreatePipeline,
  CleanBureau,
  CleanOfficeGoods,
  TransformingConclusion,
  CreateOntologyIntro,
  CreateYourObject,
  CreateOntologyConclusion,
  ConfiguringActionsIntro,
  EnablingEdits,
  CreateAssignOrderAction,
  FinishConfiguringAction,
  ConfiguringActionsConclusion,
  AutomateIntro,
  AccessingAutomate,
  CreateAutomationCondition,
  CreateAutomationEffect,
  CreateAutomationReview,
  ManagingAutomations,
  AutomateConclusion,
  AIPIntro,
  AccessingAIP,
  BuildingWorkflowAIP,
  AIPToolsAndOutput,
} from './pages';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="overview" element={<Overview />} />
          <Route path="introduction" element={<Introduction />} />
          <Route path="use-case" element={<UseCase />} />
          <Route path="create-project" element={<CreateProject />} />
          <Route path="create-folder" element={<CreateFolder />} />
          <Route path="data-connection-intro" element={<DataConnectionIntro />} />
          <Route path="open-data-connection" element={<OpenDataConnection />} />
          <Route path="configure-data-connection-details" element={<ConfigureDataConnectionDetails />} />
          <Route path="configure-data-sync" element={<ConfigureDataSync />} />
          <Route path="transforming-intro" element={<TransformingIntro />} />
          <Route path="create-pipeline" element={<CreatePipeline />} />
          <Route path="clean-bureau" element={<CleanBureau />} />
          <Route path="clean-office-goods" element={<CleanOfficeGoods />} />
          <Route path="transforming-conclusion" element={<TransformingConclusion />} />
          <Route path="create-ontology-intro" element={<CreateOntologyIntro />} />
          <Route path="create-your-object" element={<CreateYourObject />} />
          <Route path="create-ontology-conclusion" element={<CreateOntologyConclusion />} />
          <Route path="configuring-actions-intro" element={<ConfiguringActionsIntro />} />
          <Route path="enabling-edits" element={<EnablingEdits />} />
          <Route path="create-assign-order-action" element={<CreateAssignOrderAction />} />
          <Route path="finish-configuring-action" element={<FinishConfiguringAction />} />
          <Route path="configuring-actions-conclusion" element={<ConfiguringActionsConclusion />} />
          <Route path="automate-intro" element={<AutomateIntro />} />
          <Route path="accessing-automate" element={<AccessingAutomate />} />
          <Route path="create-automation-condition" element={<CreateAutomationCondition />} />
          <Route path="create-automation-effect" element={<CreateAutomationEffect />} />
          <Route path="create-automation-review" element={<CreateAutomationReview />} />
          <Route path="managing-automations" element={<ManagingAutomations />} />
          <Route path="automate-conclusion" element={<AutomateConclusion />} />
          <Route path="aip-intro" element={<AIPIntro />} />
          <Route path="accessing-aip" element={<AccessingAIP />} />
          <Route path="building-workflow-aip" element={<BuildingWorkflowAIP />} />
          <Route path="aip-tools-output" element={<AIPToolsAndOutput />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
