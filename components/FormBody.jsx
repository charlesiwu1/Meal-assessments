import { useState } from "react";
import { FaSignInAlt } from "react-icons/fa";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

export default function formBody() {
  const [showMealButton, setShowMealButton] = useState(false);
  const [showLunchIntake, setShowLunchIntake] = useState(false);
  const [showConsumeMeal, setShowConsumeMeal] = useState(false);
  const [showPercentage, setShowPercentage] = useState(false);

  // for signUp form

  function signUp(formData) {
    const meal = formData.get("meal");
  }

  function onClickMeal() {
    setShowMealButton(true);
  }

  function onClickLunchIntake() {
    setShowLunchIntake(true);
  }

  function onClickConsumeMeal() {
    setShowConsumeMeal(true);
  }

  function onClickPercentage() {
    setShowPercentage(true);
    setShowLunchIntake(false);
    setShowMealButton(false);
  }

  return (
    <div>
      <form action={signUp}>
        {!showMealButton &&
          !showLunchIntake &&
          !showConsumeMeal &&
          !showPercentage && (
            <button className='meal-button' type='button' onClick={onClickMeal}>
              meal
            </button>
          )}

        <br />

        {showMealButton && !showLunchIntake && (
          <button
            className='lunch-button'
            type='button'
            onClick={onClickLunchIntake}
          >
            lunch intake
          </button>
        )}

        {showLunchIntake && !showConsumeMeal && (
          <section>
            <h3 className='lunch-h3'>Lunch Intake</h3>
            <label>
              <input
                type='radio'
                name='lunchIntake'
                value='Consumed meal'
                onClick={onClickPercentage}
              />
              Consumed meal
            </label>

            <br />
            <label>
              <input
                type='radio'
                name='lunchIntake'
                value='Consumed alternative meal'
              />
              Consumed alternative meal
            </label>

            <br />
            <label>
              <input type='radio' name='lunchIntake' value='Refused meal' />
              Refused meal
            </label>
          </section>
        )}

        {showPercentage && (
          <section>
            <h3 className='percentage'> Percentage of lunch consumed</h3>
            <label>
              <input type='radio' name='percentage' value='75%-100%' />
              75%-100%
            </label>
            <br />
            <label>
              <input type='radio' name='percentage' value='50%-75%' />
              50%-75%
            </label>
            <br />
            <label>
              <input type='radio' name='percentage' value='25%-49%' />
              25%-49%
            </label>
          </section>
        )}

        {/* LOGIN FORM */}
      </form>
    </div>
  );
}
