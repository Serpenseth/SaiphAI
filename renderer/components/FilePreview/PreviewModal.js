import { DomQuery } from '../../utility/utilities.js';

const PreviewModal = {
  createFilePreview(language, highlighted) {
    const fileElement = document.createElement('div');
    fileElement.id = 'expanded-file-contents';
    fileElement.className = 'expanded-file-contents';
    fileElement.innerHTML = `<pre><code class="hljs language-${language}">${highlighted}</code></pre>`

    if (DomQuery.getElement('close-preview')) {
      DomQuery.removeElement('close-preview');
    }

    const closeBtn = document.createElement('button');
    closeBtn.id = 'close-preview';
    closeBtn.textContent = 'X';
    closeBtn.className = 'close-preview';

    DomQuery.getElement('display-selected-files').appendChild(closeBtn);

    return fileElement;
  },

  createImagePreview(imageBlob) {
    const imageElement = document.createElement('img');
    imageElement.id = 'expanded-file-contents';
    imageElement.className = 'expanded-image-contents';
    imageElement.setAttribute("src", imageBlob);
    imageElement.onload = () => URL.revokeObjectURL(imageElement.src);

    if (DomQuery.getElement('close-preview')) {
      DomQuery.removeElement('close-preview');
    }

    const closeBtn = document.createElement('button');
    closeBtn.id = 'close-preview';
    closeBtn.textContent = 'X';
    closeBtn.className = 'close-preview';

    DomQuery.getElement('display-selected-files').appendChild(closeBtn);

    return imageElement;
  },
}

export { PreviewModal };
