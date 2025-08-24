 
const WorkoutSessions = () => {
  return (
    <section className='workout_session'>
      <div className='wrapper' >
        <h1>TOP WORKOUT SESSION</h1>
        <p>Push your limits with our most intense and results-driven training program.
           Designed for all fitness levels, it combines strength, cardio, and endurance in one powerful session. 
            </p>
            <img src="/gym/img5.jpg" alt="" />
      </div>
      <div className="wrapper">
        <h1>FEATURED BOOTCAMP</h1>
        <p>High-intensity training with expert guidance to build strength, burn calories, and push your limits.</p>
         <div className="bootcamps">
        <div >
          <h4>Power Strength Bootcamp</h4>
          <p>Build raw strength with compound lifts, resistance training, and core-focused workouts. Perfect for anyone wanting to increase muscle power and definition.</p>
        </div>
        <div  >
          <h4>HIIT Blast Bootcamp</h4>
          <p>Torch calories fast with high-intensity intervals that mix cardio and bodyweight exercises. Designed to boost endurance and burn fat efficiently.</p>
        </div>
        <div  >
          <h4>Functional Fitness Bootcamp</h4>
          <p>Improve mobility, balance, and everyday strength through dynamic, full-body movements. Ideal for athletes and fitness enthusiasts alike.</p>
        </div>
        <div  >
          <h4>Endurance Challenge Bootcamp</h4>
          <p>Push your limits with longer circuits, stamina drills, and cardiovascular conditioning. Great for runners, cyclists, and anyone seeking lasting energy.</p>
        </div>
        <div  >
          <h4>Strength & Sweat Bootcamp</h4>
          <p>A balanced mix of weight training and intense cardio bursts for total body transformation. Expect results in strength, tone, and overall fitness.</p>
        </div>
        </div>
        
      </div>
    </section>
  );
};

export default WorkoutSessions;
