const $ = id => document.getElementById(id);

const billInput = $('bill');
const tipInput = $('tipPercent');
const peopleInput = $('people');
const tipAmountEl = $('tipAmount');
const totalAmountEl = $('totalAmount');
const perPersonEl = $('perPerson');

const calculateBtn = $('calculate');
const splitBtn = $('split');
const clearBtn = $('clear');

function formatCurrency(v){
  return '$' + Number(v || 0).toFixed(2);
}

function calculateTip(){
  const bill = parseFloat(billInput.value) || 0;
  const tipPercent = parseFloat(tipInput.value) || 0;
  const people = Math.max(1, parseInt(peopleInput.value) || 1);

  const tipAmount = bill * (tipPercent/100);
  const total = bill + tipAmount;

  tipAmountEl.textContent = formatCurrency(tipAmount);
  totalAmountEl.textContent = formatCurrency(total);
  perPersonEl.textContent = formatCurrency(total / people);
}

function splitTotal(){
  const totalText = totalAmountEl.textContent.replace(/[^0-9.-]+/g,'');
  let total = parseFloat(totalText);
  if (isNaN(total) || total <= 0){
    // If total not calculated, compute first
    calculateTip();
    total = parseFloat(totalAmountEl.textContent.replace(/[^0-9.-]+/g,''));
  }
  const people = Math.max(1, parseInt(peopleInput.value) || 1);
  const per = total / people;
  perPersonEl.textContent = formatCurrency(per);
}

function clearAll(){
  billInput.value = '';
  tipInput.value = '15';
  peopleInput.value = '1';
  tipAmountEl.textContent = '$0.00';
  totalAmountEl.textContent = '$0.00';
  perPersonEl.textContent = '$0.00';
}

calculateBtn.addEventListener('click', e => { e.preventDefault(); calculateTip(); });
splitBtn.addEventListener('click', e => { e.preventDefault(); splitTotal(); });
clearBtn.addEventListener('click', e => { e.preventDefault(); clearAll(); });

// allow Enter key to calculate
[billInput, tipInput, peopleInput].forEach(inp => {
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') calculateTip();
  });
});
