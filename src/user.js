import { cretaeComponent } from "../framework";
import {div} from "../framework/element";
import { onClick } from "../framework/event";

const initialState = { firstName : "Marvin" , lastName : "Frachet"};
const methods = {
    changeName: (state ,  firstName ) => ({
        ...state ,  firstName
    })
};
const template = ({
    firstName  , lastName 
})  => div `${onclick(() => alert(firstName))} Hello ${firstName} ${lastName}`;
export const User  = cretaeComponent{( template , methods , initialState)};

