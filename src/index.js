import BpmnModeler from 'bpmn-js/lib/Modeler';
import 'bpmn-js/dist/assets/diagram-js.css';
import 'bpmn-js/dist/assets/bpmn-js.css';
import 'bpmn-js/dist/assets/bpmn-font/css/bpmn.css';
import './style.css';

const initialDiagram = `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL"
  xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI"
  xmlns:dc="http://www.omg.org/spec/DD/20100524/DC"
  id="Definitions_1" targetNamespace="http://example.com/bpmn">
  <bpmn:process id="Process_1" isExecutable="false">
    <bpmn:startEvent id="StartEvent_1" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="Process_1">
      <bpmndi:BPMNShape id="StartEvent_1_di" bpmnElement="StartEvent_1">
        <dc:Bounds x="180" y="120" width="36" height="36" />
      </bpmndi:BPMNShape>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`;

const modeler = new BpmnModeler({ container: '#canvas' });
const message = document.querySelector('#message');
const fileInput = document.querySelector('#open-file');

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle('error', isError);
}

async function openDiagram(xml) {
  const { warnings } = await modeler.importXML(xml);
  modeler.get('canvas').zoom('fit-viewport');
  if (warnings.length) {
    console.warn('Warnungen beim Import:', warnings);
    showMessage('Das Diagramm wurde mit Warnungen geöffnet. Details stehen in der Konsole.');
  } else {
    showMessage('');
  }
}

function reportError(action, error) {
  console.error(action, error);
  showMessage(`${action}: ${error.message}`, true);
}

function download(content, name, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

document.querySelector('#new-diagram').addEventListener('click', async () => {
  try {
    await openDiagram(initialDiagram);
  } catch (error) {
    reportError('Diagramm konnte nicht erstellt werden', error);
  }
});

fileInput.addEventListener('change', async () => {
  const file = fileInput.files[0];
  if (!file) return;

  try {
    await openDiagram(await file.text());
  } catch (error) {
    reportError('Datei konnte nicht geöffnet werden', error);
  } finally {
    fileInput.value = '';
  }
});

document.querySelector('#download-bpmn').addEventListener('click', async () => {
  try {
    const { xml } = await modeler.saveXML({ format: true });
    download(xml, 'diagramm.bpmn', 'application/xml;charset=utf-8');
    showMessage('');
  } catch (error) {
    reportError('BPMN konnte nicht gespeichert werden', error);
  }
});

document.querySelector('#download-svg').addEventListener('click', async () => {
  try {
    const { svg } = await modeler.saveSVG();
    download(svg, 'diagramm.svg', 'image/svg+xml;charset=utf-8');
    showMessage('');
  } catch (error) {
    reportError('SVG konnte nicht exportiert werden', error);
  }
});

openDiagram(initialDiagram).catch((error) => {
  reportError('Diagramm konnte nicht initialisiert werden', error);
});
