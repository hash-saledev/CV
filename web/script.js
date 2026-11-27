'use strict';

const printButton = document.getElementById('print-cv');

if (printButton) {
  printButton.addEventListener('click', () => {
    // Open browser print dialog to print or save as PDF.
    window.print();
  });
}

// Set a clean filename when printing the CV.
const originalTitle = document.title;

window.addEventListener('beforeprint', () => {
  document.title = 'Vladislav_Salenikov_CV';
});

window.addEventListener('afterprint', () => {
  document.title = originalTitle;
});