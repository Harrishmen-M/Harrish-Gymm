import React, { useState } from "react";
import SectionWrapper from "./SectionWrapper";
import { SCHEMES, WORKOUTS } from "../Utils/schedule.js";
import Workout from "./Workout";
import flattenColorPalette from "tailwindcss/lib/util/flattenColorPalette";
import Button from "./Button";

function Header(props) {
  const { index, title, description } = props;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-center gap-2">
        <p className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-400">
          {index}
        </p>
        <h4 className="text-xl sm:text-2xl md:text-3xl ">{title}</h4>
      </div>
      <p className="text-sm sm:text-base mx-auto">{description}</p>
    </div>
  );
}

export default function Generator(props) {
  const [showModel, setShowmodel] = useState(false);
  const {
    poison,
    setPoison,
    muscle,
    setMuscle,
    goals,
    setGoals,
    updateWorkout,
  } = props;

  function toggleModal() {
    setShowmodel(!showModel);
  }

  function updateMuscle(muscleGroup) {
    if (muscle.includes(muscleGroup)) {
      setMuscle(muscle.filter((val) => val !== muscleGroup));
      return;
    }

    if (muscle.length > 2) {
      return;
    }

    if (poison != "individual") {
      setMuscle([muscleGroup]);
      setShowmodel(false);
      return;
    }

    setMuscle([...muscle, muscleGroup]);
    if (muscle.length === 2) {
      setShowmodel(false);
    }
  }

  return (
    <SectionWrapper
      id={"generate"}
      header={"Generate your workout"}
      title={["It's", "Huge", "o'Clock"]}
    >
      <Header
        index={"01"}
        title={"Pick your poison"}
        description={"Select the workout you wish to endure"}
      />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Object.keys(WORKOUTS).map((workout, workoutIndex) => {
          return (
            <button
              onClick={() => {
                setMuscle([]);
                setPoison(workout);
              }}
              className={
                "bg-slate-950 px-4 border py-4 rounded-lg duration-200 hover:border-blue-600 cursor-pointer " +
                (workout === poison ? "border-blue-600" : "border-blue-400")
              }
              key={workoutIndex}
            >
              <p className="capitalize">{workout.replaceAll("_", " ")}</p>
            </button>
          );
        })}
      </div>

      <Header
        index={"02"}
        title={"Lock on targets"}
        description={"Select the muscle judge for annihilation"}
      />
      <div className="bg-slate-950 p-3 border border-solid border-blue-400 rounded-lg flex flex-col">
        <button
          onClick={toggleModal}
          className="relative flex items-center justify-center cursor-pointer"
        >
          <p className="capitalize">
            {muscle.length === 0 ? "Select muscle group" : muscle.join(" ")}
          </p>
          <i className="fa-solid absolute right-3 top-1/2 -translate-y-1/2 fa-caret-down"></i>
        </button>
        <div className="flex flex-col gap-4  mt-4 px-4">
          {showModel && (
            <div className="flex flex-col gap-1 px-3 pb-3">
              {(poison === "individual"
                ? WORKOUTS[poison]
                : Object.keys(WORKOUTS[poison])
              ).map((muscleGroup, muscleGroupIndex) => {
                return (
                  <button
                    className={
                      "hover:text-blue-400 duration-200 px-4 cursor-pointer " +
                      (muscle.includes(muscleGroup) ? "text-blue-400" : "")
                    }
                    key={muscleGroupIndex}
                    onClick={() => {
                      updateMuscle(muscleGroup);
                    }}
                  >
                    <p className="uppercase">{muscleGroup}</p>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <Header
        index={"03"}
        title={"Become worrior"}
        description={"Select your ultimate goal"}
      />
      <div className="grid grid-cols-1 sm:grid-cols-3  gap-4">
        {Object.keys(SCHEMES).map((scheme, schemeIndex) => {
          return (
            <button
              onClick={() => {
                setGoals(scheme);
              }}
              className={
                "bg-slate-950  border py-4 rounded-lg duration-200 hover:border-blue-600 cursor-pointer " +
                (scheme === goals ? "border-blue-600" : "border-blue-400")
              }
              key={schemeIndex}
            >
              <p className="capitalize">{scheme.replaceAll("_", " ")}</p>
            </button>
          );
        })}
      </div>
      <Button text={"Formulate"} func={updateWorkout} />
    </SectionWrapper>
  );
}
