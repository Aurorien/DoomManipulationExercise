interface ImgInfo {
  url: string | null;
  height: string;
  width: string;
}

interface Instruction {
  order: number;
  text: string | null;
}

export function part1(): void {
  const name = document.querySelector<HTMLHeadingElement>("#recipe-name");
  console.log("1. Name of the recipe: ", name?.textContent);
  console.log("2. HTML tag: ", name?.tagName);

  const description = document.querySelector<HTMLElement>(".description");

  if (description) {
    const fontSize = window.getComputedStyle(description).fontSize;
    console.log("3. Description font-size: ", fontSize);
  }

  const img = document.querySelector<HTMLImageElement>("img");
  console.log("4. Alt text on image: ", img?.getAttribute("alt"));

  if (img) {
    const imgInfoObject: ImgInfo = {
      url: img.getAttribute("src"),
      height: window.getComputedStyle(img).height,
      width: window.getComputedStyle(img).width,
    };

    console.log("5. Image info: ", imgInfoObject);
  }

  const pasteIngredientsListItems = document.querySelector(
    ".ingredients-list-paste"
  )?.children;

  const numOfIngredients = pasteIngredientsListItems?.length || 0;

  console.log("6. Number of li elements:", numOfIngredients);

  console.log(
    "7. Fourth element of ingredients: ",
    pasteIngredientsListItems?.[3]
  );

  const instructions = document.querySelector(".instructions-list")?.children;

  const instructionsList: Instruction[] = [];

  if (instructions) {
    Array.from(instructions).forEach((element, index) => {
      const instruction: Instruction = {
        order: index + 1,
        text:
          element.textContent
            ?.replace(/\n/g, " ")
            .replace(/\s+/g, " ")
            .trim() || "",
      };

      instructionsList.push(instruction);
    });
  }

  console.log("8. Instructions: ", instructionsList);
}
