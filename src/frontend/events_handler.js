import { getElement } from "./dom_query.js";

//== Registration functions ==//

function registerClickEvent(element, fn, abortSignal=null) {
    const el = getElement(element);
    const signal = abortSignal ? { signal: abortSignal } : {};
    if (el) {
        el.addEventListener("click", fn, signal);
    }
}

function registerDocumentClickEvent(fn) {
    document.body.addEventListener("click", fn);
}

function registerInputEvent(element, fn, abortSignal=null) {
    const el = getElement(element);
    const signal = abortSignal ? { signal: abortSignal } : {};
    if (el) {
        el.addEventListener('keydown', fn, signal);
    }
}

function registerHoverOnEvent(element, fn, abortSignal=null) {
    const el = getElement(element);
    const signal = abortSignal ? { signal: abortSignal } : {};
    if (el) {
        el.addEventListener('mouseover', fn, signal);
    }
}

function registerHoverOffEvent(element, fn, abortSignal=null) {
    const el = getElement(element);
    const signal = abortSignal ? { signal: abortSignal } : {};
    if (el) {
        el.addEventListener('mouseleave', fn, signal);
    }
}

function registerContextMenuEvent(element, fn) {
    const el = getElement(element);
    if (el) {
        el.addEventListener('contextmenu', fn);
    }
}

//== Removal functions ==//

function removeHoverOnEvent(element, fn) {
    const el = getElement(element);
    if (el) {
        el.removeEventListener('mouseover', fn);
    }
}

function removeHoverOffEvent(element, fn) {
    const el = getElement(element);
    if (el) {
        el.removeEventListener('mouseleave', fn);
    }
}

function removeClickEvent(element, fn) {
    const el = getElement(element);
    if (el) {
        el.removeEventListener("click", fn);
    }
}

function removeKeyDownEvent(element, fn) {
    const el = getElement(element);
    if (el) {
        el.removeEventListener("keydown", fn);
    }
}

export {
    registerClickEvent,
    registerInputEvent,
    registerDocumentClickEvent,
    registerHoverOnEvent,
    registerHoverOffEvent,
    removeHoverOnEvent,
    removeHoverOffEvent,
    removeClickEvent,
    removeKeyDownEvent,
};
