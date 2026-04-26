const fs = require('fs');
const path = require('path');

const file = 'c:/Users/ferne/OneDrive/Desktop/Remastered/Remastered Page HTML/productos.html';
let content = fs.readFileSync(file, 'utf8');

// Replace the images with the RDRP link wrapper
content = content.replace(/<img src=\"(.*?)\" alt=\"(.*?)\" class=\"product-img\">/g, 
  '<a href=\"$1\" class=\"RDRP\">\n                                <img src=\"$1\" alt=\"$2\" class=\"product-img\">\n                                <div class=\"overlay-info\">\n                                    <span class=\"btn-ampliar\">🔍 Ampliar</span>\n                                </div>\n                            </a>');

// Update the javascript to handle missing .breve-info securely
const jsToFind = /modalInfo\.textContent = this\.querySelector\('\.breve-info'\)\.textContent;/g;
const newJs = `const breveInfo = this.querySelector('.breve-info');
                    if (breveInfo) {
                        modalInfo.textContent = breveInfo.textContent;
                    } else {
                        const card = this.closest('.product-card');
                        const desc = card ? card.querySelector('.product-desc') : null;
                        modalInfo.textContent = desc ? desc.textContent : '';
                    }`;
content = content.replace(jsToFind, newJs);

fs.writeFileSync(file, content);
console.log('Update complete');
