/*export const init = (selector, component) => {
  // 1. Select real DOM root
  const app = document.querySelector(selector);

  // 2. Create real DOM element from virtual node
  const newElement = document.createElement(component.type);

  // 3. Create text node from template
  const newTextContent = document.createTextNode(component.template);

  // 4. Attach text to element
  newElement.append(newTextContent);

  // 5. Attach element to DOM
  app.append(newElement);
};*/
import * as snabbdom from "snabbdom";
import { eventListenersModule } from "snabbdom"
const patch = snabbdom.init([eventListenersModule]);
export const init = (selector , component ) => {
    const app = document .querySelector(selector)
    patch(app , component.template)

};
let state = {};
export const cretaeComponent = ({
    template , 
    methods = {},
    initialState  = {},

}) => {
    state = initialState,
    let previous;
    const mappedMethods = (props) =>
        Object.keys(methods).reduce(
            (acc,key) => ({
                 ...acc,
                 [key ] : (...args) =>{
                    state = methods[key ](state , ...args);
                    const nextNode =  template({
                        ...props,
                        ...state,
                        methods : mappedMethods(props),
                    });
                    patch(previous.template , nextNode.template);
                    previous = nextNode;
                    return state;
                }
            }),
            {}
        );
        return (props) => {
            previous = template({
                ...props , ...state , methods: mappedMethods(props)
            });
            patch(previous.template, nextNode.template );
            previous = nextNode;
            return state;
        }
}


