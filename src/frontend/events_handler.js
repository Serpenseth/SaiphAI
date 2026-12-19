import { getElement } from "./dom_query.js";

//== Registration functions ==//

function registerClickEvent(element, fn, abortSignal) {
    const el = getElement(element);
    if (el) {
        el.addEventListener("click", fn, { signal: abortSignal });
    }
}

function registerDocumentClickEvent(fn) {
    document.body.addEventListener("click", fn);
}

function registerInputEvent(element, fn, abortSignal) {
    const el = getElement(element);
    if (el) {
        el.addEventListener('input', fn, { signal: abortSignal });
    }
}

function registerHoverOnEvent(element, fn, abortSignal) {
    const el = getElement(element);
    if (el) {
        el.addEventListener('mouseover', fn, { signal: abortSignal });
    }
}

function registerHoverOffEvent(element, fn, abortSignal) {
    const el = getElement(element);
    if (el) {
        el.addEventListener('mouseleave', fn, { signal: abortSignal });
    }
}

function registerChangeEvent(element, fn, abortSignal) {
    const el = getElement(element);
    if (el) {
        el.addEventListener('change', fn, { signal: abortSignal });
    }
}

function registerContextMenuEvent(element, fn) {
    const el = getElement(element);
    if (el) {
        el.addEventListener('contextmenu', fn);
    }
}

export {
    registerClickEvent,
    registerInputEvent,
    registerDocumentClickEvent,
    registerHoverOnEvent,
    registerHoverOffEvent,
    registerChangeEvent,
};
