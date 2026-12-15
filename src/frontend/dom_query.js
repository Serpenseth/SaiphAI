function getElement(id) {
    if (id?.includes('.') || id?.includes('#')) {
        return document.querySelector(id)
    }
    return document.getElementById(id);
}

function showElement(element, state, useFlex=true) {
    const style = useFlex ? "flex" : "";
    const el = getElement(element);
    if (el) {
        state ? el.style.display = style : el.style.display = "none";
    }
}

function toggleVisibility(id, isVisible) {
    const el = getElement(id);
    if (el) {
        el.style.contentVisibility = isVisible ? '' : 'hidden';
        el.style.opacity = isVisible ? 1 : 0;
        el.style.visibility = isVisible ? 'visible' : 'hidden';
    }
}

function removeElement(element) {
    const el = getElement(element);
    if (el) {
        el.remove();
    }
}

function updateElementText(element, newText) {
    const el = getElement(element);
    if (el) {
        el.textContent = newText;
    }
}

function appendChild(parentElement, child) {
    parentElement.appendChild(child);
}

function prependChild(parentElement, child) {
    parentElement.before(child);
}

function appendAsFirstChild(parentElement, child) {
    parentElement.insertFirstChild(child);
}

function setElementWidth(element, newWidth) {
    const el = getElement(element);
    if (el) {
        el.style.width = newWidth;
    }
}

function setElementBorder(element, newBorder) {
    const el = getElement(element);
    if (el) {
        el.style.border = newBorder;
    }
}

function htmlTemplateToDOM(htmlString) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, 'text/html');
    const body = doc.body;

    const elements = Array.from(body.childNodes).filter(node =>
      node.nodeType === Node.ELEMENT_NODE
    );

    const fragment = document.createDocumentFragment();
    elements.forEach(el => fragment.appendChild(el));

    return fragment;
}

function getAllElementSelector(selector) {
    return document.querySelectorAll(selector);
}

function updateElementText(element, newText) {
    const el = getElement(element);
    if (el) {
        element.innerText = newText;
    }
}

export {
    getElement,
    showElement,
    toggleVisibility,
    removeElement,
    updateElementText,
    appendChild,
    prependChild,
    appendAsFirstChild,
    setElementWidth,
    setElementBorder,
    htmlTemplateToDOM,
    getAllElementSelector,
    updateElementText,
};
