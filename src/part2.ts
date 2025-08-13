import { correctHTML } from "./correct";
import { wrongHTML } from "./wrong";
// import { addStylesheet, removeStylesheet } from "./main";
import cheesecake from "./assets/frozen-cheesecake-slice.jpg";

export function part2(): void {
  // 1.
  const logoText = document.querySelector<HTMLElement>(".logo-text")!;
  logoText.style.color = "#384241";

  // Alternative that extracts and use the styles in correct.css
  // extractAndApplyCorrectColor(".logo-text");

  // 2.
  const header = document.querySelector<HTMLElement>("header")!;
  header.style.justifyContent = "normal";

  // 3.
  header.style.borderBottomColor = "lightgray";

  // Alternative that extracts and use the styles in correct.css
  // extractAndApplyCorrectBorderColorBottom("header");

  // 4.
  const recipeName =
    wrongHTML.querySelector<HTMLHeadingElement>("#recipe-name");
  const correctRecipeName = correctHTML.querySelector("#recipe-name");

  if (recipeName && correctRecipeName) {
    recipeName.textContent = correctRecipeName.textContent;
  }

  // 5.
  const timeSpan = wrongHTML.querySelector<HTMLSpanElement>(
    ".time-container > span"
  );
  timeSpan?.classList.add("material-symbols-outlined");

  // 6.
  const time = wrongHTML.querySelector<HTMLSpanElement>(".time");
  const correctTime = correctHTML.querySelector<HTMLSpanElement>(".time");

  if (time && correctTime) {
    time.textContent = correctTime.textContent;
  }

  // 7.
  const img = wrongHTML.querySelector<HTMLImageElement>("img");
  img?.setAttribute("src", cheesecake);

  // 8.
  const ingredientsContainer = wrongHTML.querySelector<HTMLElement>(
    ".ingredients-container"
  )!;
  ingredientsContainer.style.backgroundColor = "#f9f9f9";

  // Alternative that extracts and use the styles in correct.css
  // extractAndApplyCorrectBackgroundColor(".how-to-do .ingredients-container");

  // 9.
  const ingredientsListBottom = wrongHTML.querySelector<HTMLElement>(
    ".ingredients-list-bottom"
  );

  if (ingredientsListBottom) {
    ingredientsListBottom.querySelector("p")?.remove();
    ingredientsListBottom.innerHTML = `     
    <li>15st digistivetex</li>
    <li>Lite smör</li>
    `;
  }

  //10.
  const ingredientsListPaste = wrongHTML.querySelector<HTMLElement>(
    ".ingredients-list-paste"
  );

  if (ingredientsListPaste) {
    ingredientsListPaste.children[2].textContent = "3tsk vaniljsocker";
  }

  // 11.
  const li = document.createElement("li");
  li.innerText = "400g naturell philadelphiaost";

  if (ingredientsListPaste) {
    ingredientsListPaste.insertAdjacentElement("beforeend", li);
  }

  // 12.
  const instructionsHeading =
    wrongHTML.querySelector<HTMLHeadingElement>(".instructions");
  instructionsHeading?.classList.remove("shadow");

  // 13.
  const instructionsList =
    wrongHTML.querySelector<HTMLElement>(".instructions-list");
  if (instructionsList) {
    instructionsList.children[1].textContent =
      "Separera ägggulor och äggvitor. Äggvitorna lägger du i en stor bunke, äggulorna i en liten bunke.";

    instructionsList.children[8].textContent = "Ställ in i frysen över natten.";
  }
}

// Alternative that extracts and use the styles in correct.css

// function extractAndApplyCorrectColor(elementSelector: string) {
//   const element = document.querySelector<HTMLElement>(elementSelector);

//   if (!element) {
//     console.warn(`Element not found: ${elementSelector}`);
//     return;
//   }

//   removeStylesheet("wrong");

//   const link = document.createElement("link");
//   link.rel = "stylesheet";
//   link.href = "./src/correct.css";
//   link.id = "correct";

//   // The callback will run after the CSS is fully loaded and applied
//   link.onload = () => {
//     const computedStyle = window.getComputedStyle(element);
//     const correctColor = computedStyle.color;

//     console.log("correctBackgroundColor after CSS load:", correctColor);

//     removeStylesheet("correct");
//     addStylesheet("./src/wrong.css", "wrong");

//     element.style.color = correctColor;
//   };

//   document.head.appendChild(link);
// }

// function extractAndApplyCorrectBorderColorBottom(elementSelector: string) {
//   const element = document.querySelector<HTMLElement>(elementSelector);

//   if (!element) {
//     console.warn(`Element not found: ${elementSelector}`);
//     return;
//   }

//   removeStylesheet("wrong");

//   const link = document.createElement("link");
//   link.rel = "stylesheet";
//   link.href = "./src/correct.css";
//   link.id = "correct";

//   // The callback will run after the CSS is fully loaded and applied
//   link.onload = () => {
//     const computedStyle = window.getComputedStyle(element);
//     const correctBorderColor = computedStyle.borderBottomColor;

//     console.log("correctBackgroundColor after CSS load:", correctBorderColor);

//     removeStylesheet("correct");
//     addStylesheet("./src/wrong.css", "wrong");

//     element.style.borderBottomColor = correctBorderColor;
//   };

//   document.head.appendChild(link);
// }

// function extractAndApplyCorrectBackgroundColor(elementSelector: string) {
//   const element = document.querySelector<HTMLElement>(elementSelector);

//   if (!element) {
//     console.warn(`Element not found: ${elementSelector}`);
//     return;
//   }

//   removeStylesheet("wrong");

//   const link = document.createElement("link");
//   link.rel = "stylesheet";
//   link.href = "./src/correct.css";
//   link.id = "correct";

//   // The callback will run after the CSS is fully loaded and applied
//   link.onload = () => {
//     const computedStyle = window.getComputedStyle(element);
//     const correctBackgroundColor = computedStyle.backgroundColor;

//     console.log(
//       "correctBackgroundColor after CSS load:",
//       correctBackgroundColor
//     );

//     removeStylesheet("correct");
//     addStylesheet("./src/wrong.css", "wrong");

//     element.style.backgroundColor = correctBackgroundColor;
//   };

//   document.head.appendChild(link);
// }
