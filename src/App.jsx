import { useState } from "react";
import Generator from "./Components/Generator";
import Hero from "./Components/Hero";
import Workout from "./Components/Workout";
import { generateWorkout } from "./Utils/functions";

export default function App() {
  const [poison, setPoison] = useState("individual");
  const [muscle, setMuscle] = useState([]);
  const [goals, setGoals] = useState("strengh_power");
  const [workout, setWorkout] = useState(null);

  function updateWorkout() {
    if (muscle.length < 0) {
      return;
    }
    let newWorkout = generateWorkout({ poison, muscles: muscle, goal: goals });
    window.location.href = "#workout"

    setWorkout(newWorkout);
    console.log(newWorkout);
  }

  return (
    <main className="min-h-dvh flex flex-col bg-gradient-to-r from-slate-800 to-slate-950 text-white text-sm sm:text-base">
      <Hero />
      <Generator
        poison={poison}
        setPoison={setPoison}
        muscle={muscle}
        setMuscle={setMuscle}
        goals={goals}
        setGoals={setGoals}
        updateWorkout={updateWorkout}
      />
      {workout && <Workout workout={workout} />}
    </main>
  );
}
