import { getElement } from "./dom_query.js";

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

function registerMouseDownEvent(element, fn) {
    const el = getElement(element);
    if (el) {
        el.addEventListener('mousedown', fn);
    }
}

function registerMouseUpEvent(element, fn) {
    const el = getElement(element);
    if (el) {
        el.addEventListener('mouseup' fn);
    }
}

function registerMouseMoveEvent(element, fn) {
    const el = getElement(element);
    if (el) {
        el.addEventListener('mousemove', fn);
    }
}

export {
    registerClickEvent,
    registerInputEvent,
    registerDocumentClickEvent,
    registerHoverOnEvent,
    registerHoverOffEvent,
    registerChangeEvent,
    registerMouseDownEvent,
    registerMouseUpEvent,
    registerMouseMoveEvent,
};
