import { AppHeader } from './components/AppHeader';
import { ExceptionTriage } from './components/ExceptionTriage';
import { SupervisorFieldMap } from './components/SupervisorFieldMap';
import { UnitEconomicsLedger } from './components/UnitEconomicsLedger';
import { WeighbridgeIntake } from './components/WeighbridgeIntake';
import { AgriOSProvider, useAgriOS } from './context/AgriOSContext';

function AgriOSShell() {
  const { activeView } = useAgriOS();

  return (
    <div className="min-h-screen w-full bg-surface text-on-surface flex flex-col">
      <AppHeader />
      {activeView === 'ledger' && <UnitEconomicsLedger />}
      {activeView === 'triage' && <ExceptionTriage />}
      {activeView === 'field-map' && <SupervisorFieldMap />}
      {activeView === 'weighbridge' && <WeighbridgeIntake />}
    </div>
  );
}

export default function App() {
  return (
    <AgriOSProvider>
      <AgriOSShell />
    </AgriOSProvider>
  );
}
