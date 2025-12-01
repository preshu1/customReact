function customRender(element, container) {
  const domElement = document.createElement(element.type);
  domElement.innerHTML = element.Children;
  //here this we can optimize these lines of code by using a loop rather than coding each time
  //domElement.setAttribute("href", element.props.href);
  //domElement.setAttribute("target", element.props.target);
  //using for in loop

  for (const prop in element.props) {
    if (prop === "children") continue;
    domElement.setAttribute(prop, element.props[prop]);
  }
  container.appendChild(domElement);
}
const reactElement = {
  type: "a",
  props: {
    href: "https://www.google.com",
    target: "_blank",
  },
  Children: "Click me to visit Google",
};

const mainContainer = document.getElementById("root");
customRender(reactElement, mainContainer);
