import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import { DateTime } from "luxon";

const birthDayInput = document.getElementById('birthdate');
const calculateButton = document.getElementById('calculate-btn');
const resultDiv = document.getElementById('result');

const fp = flatpickr(birthDayInput, {
  dateFormat: "d/m/Y",
  maxDate: "today",
});

calculateButton.addEventListener('click', () => {
  const selectedDates = fp.selectedDates;

  if (selectedDates.length === 0) {
    resultDiv.innerHTML = '<span class="error-msg">Please select a valid birthdate.</span>';
    return;
  }

  const dob = DateTime.fromJSDate(selectedDates[0]);
  const now = DateTime.now();
  const diff = now.diff(dob, ['years', 'months', 'days']).toObject();

  resultDiv.innerHTML = `You are <strong>${Math.floor(diff.years)} years ${Math.floor(diff.months)} months ${Math.floor(diff.days)} days</strong> old`;
})
