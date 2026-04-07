import { AnimalCard } from './component/AnimalCard.tsx';
import './styles/global.css';

export function App() {
  return (
    <div>
      <AnimalCard
        name="Tigre de Bengala"
        species="Panthera tigris tigris"
        isDangerous={true}
      />

      <AnimalCard
        name="Capivara"
        species="Hydrochoerus hydrochaeris"
        isDangerous={false}
      />

      <AnimalCard
        name="Cobra Coral"
        species="Micrurus"
        isDangerous={true}
      />
    </div>
  );
}
