import React from "react";

const WorkoutSessions = () => {
  return (
    <section className="workout_session">
      <div className="wrapper">
        <h1>TOP WORKOUT SESSION</h1>
        <p>
          Transform your body with our AA FITNESS GYM training programs. Experience professional guidance,
          state-of-the-art equipment, and a motivating environment designed for your success.
        </p>
        <img src="/img5.jpg" alt="workout" />
      </div>
      <div className="wrapper">
        <h1>FEATURED BOOTCAMPS</h1>
        <p>
          Join our intensive bootcamp programs designed to push your limits and achieve
          remarkable results. Expert trainers, proven methods, guaranteed transformation.
        </p>
        <div className="bootcamps">
          <div>
            <h4>Strength Training & Muscle Building</h4>
            <p>
              Build lean muscle mass with our comprehensive strength training program.
              Expert coaches guide you through progressive overload techniques for maximum gains.
            </p>
          </div>
          <div>
            <h4>High-Intensity Interval Training (HIIT)</h4>
            <p>
              Burn fat fast with our intense HIIT sessions. Boost metabolism, improve cardiovascular
              health, and achieve peak fitness in minimal time.
            </p>
          </div>
          <div>
            <h4>Functional Fitness & CrossFit</h4>
            <p>
              Master real-world movements with functional training. Improve strength, flexibility,
              and endurance through dynamic, challenging workouts.
            </p>
          </div>
          <div>
            <h4>Cardio & Endurance Training</h4>
            <p>
              Enhance your stamina and cardiovascular health. From treadmill sprints to cycling,
              build the endurance you need for peak performance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkoutSessions;
