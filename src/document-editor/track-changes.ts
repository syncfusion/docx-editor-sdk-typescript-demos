import { loadCultureFiles } from '../common/culture-loader';
import { DocumentEditorContainer, Ribbon, Toolbar } from '@syncfusion/ej2-documenteditor';
import { DropDownList } from '@syncfusion/ej2-dropdowns';
import { Button } from '@syncfusion/ej2-buttons';
import { TitleBar } from './title-bar';
import * as data from './data-track-changes.json';
import {
    createSpinner,
    showSpinner,
    hideSpinner,
} from '@syncfusion/ej2-popups';


/**
 * Default document editor sample
 */

function formatSave(type: string) {
    createSpinner({
        target: document.getElementById('container'),
    });
    showSpinner(document.getElementById('container'));
    let format: string = type;
    let url = (window as any).container.documentEditor.serviceUrl + 'Export';
    let http = new XMLHttpRequest();
    http.open('POST', url);
    http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
    http.responseType = 'blob';

    let sfdt = {
        Content: (window as any).container.documentEditor.serialize(),
        Filename: (window as any).container.documentEditor.documentName,
        Format: '.' + format,
    };

    http.onload = function () {
        if (http.status === 200) {
            let responseData = http.response;
            let blobUrl = URL.createObjectURL(responseData);
            let downloadLink = document.createElement('a');
            downloadLink.href = blobUrl;
            downloadLink.download =
                (window as any).container.documentEditor.documentName + '.' + format.toLowerCase();
            document.body.appendChild(downloadLink);
            hideSpinner(document.getElementById('container'));
            downloadLink.click();
            document.body.removeChild(downloadLink);
            URL.revokeObjectURL(blobUrl);
        } else {
            console.error('Request failed with status:', http.status);
            hideSpinner(document.getElementById('container'));
        }
    };

    http.send(JSON.stringify(sfdt));
}

(window as any).default = (): void => {
    loadCultureFiles();
    let hostUrl: string = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';

    let container: DocumentEditorContainer = new DocumentEditorContainer({
        serviceUrl: hostUrl, toolbarMode: 'Ribbon', enableToolbar: true, height: '100%', showPropertiesPane: false,
        enableTrackChanges: true, userColor: '#b70f34', documentEditorSettings: { showRuler: true },
        fileMenuItems: [
            'New',
            'Open',
            {
                text: 'Export',
                id: 'custom_item',
                iconCss: 'e-icons e-export',
                items: [
                    { id: 'sfdt', text: 'Syncfusion Document Text (*.sfdt)' },
                    { id: 'docx', text: 'Word Document (*.docx)' },
                    { id: 'dotx', text: 'Word Template (*.dotx)' },
                    { id: 'text', text: 'Plain Text (*.txt)' },
                    { id: 'pdf', text: 'PDF (*.pdf)' },
                    { id: 'html', text: 'HyperText Markup Language (*.html)' },
                    { id: 'rtf', text: 'Rich Text Format (*.rtf)' },
                    { id: 'md', text: 'Markdown (*.md)' },
                    { id: 'odt', text: 'OpenDocument Text (*.odt)' },
                    { id: 'wordml', text: 'Word XML Document (*.xml)' }
                ],
            },
            'Print',
        ],
        fileMenuItemClick: function (args) {
            if (args.item.id) {
                let value: string = args.item.id;
                let sampleName: string = container.documentEditor.documentName === '' ? 'sample' : container.documentEditor.documentName;
                switch (value) {
                    case 'docx':
                        container.documentEditor.save(sampleName, 'Docx');
                        break;
                    case 'sfdt':
                        container.documentEditor.save(sampleName, 'Sfdt');
                        break;
                    case 'text':
                        container.documentEditor.save(sampleName, 'Txt');
                        break;
                    case 'dotx':
                        container.documentEditor.save(sampleName, 'Dotx');
                        break;
                    case 'pdf':
                        formatSave('Pdf');
                        break;
                    case 'html':
                        formatSave('Html');
                        break;
                    case 'odt':
                        formatSave('Odt');
                        break;
                    case 'md':
                        formatSave('Md');
                        break;
                    case 'rtf':
                        formatSave('Rtf');
                        break;
                    case 'wordml':
                        formatSave('Xml');
                        break;
                }
            }
        },
    });
    DocumentEditorContainer.Inject(Toolbar,Ribbon);
    container.appendTo('#container');
    (window as any).container = container;
    container.documentEditor.currentUser = 'Nancy Davolio';
    let titleBar: TitleBar = new TitleBar(document.getElementById('documenteditor_titlebar'), container.documentEditor, true);
    container.documentEditor.open(JSON.stringify((<any>data)));
    container.documentEditor.documentName = 'Track Changes';
    titleBar.updateDocumentTitle();

    container.documentChange = (): void => {
        titleBar.updateDocumentTitle();
        container.documentEditor.focusIn();
    };
    titleBar.initializeRibbonSwitch(container);
    titleBar.showButtons(false);

    // Track Changes revision color dropdown data
    const revisionColorData: { [key: string]: Object }[] = [
        { Text: 'By author', Value: 'byAuthor' },
        { Text: 'Blue', Value: '#0000FF' },
        { Text: 'Red', Value: '#FF0000' },
        { Text: 'Pink', Value: '#FFC0CB' },
        { Text: 'Yellow', Value: '#FFFF00' }
    ];

    const fields: Object = { text: 'Text', value: 'Value' };

    const applyBtn: Button = new Button({
        cssClass: 'e-primary',
        disabled: true
    });
    applyBtn.appendTo('#apply-btn');

    const onColorChange = (): void => {
        applyBtn.disabled = false;
    };

    const insertionDrop: DropDownList = new DropDownList({
        dataSource: revisionColorData,
        fields: fields,
        value: 'byAuthor',
        placeholder: 'Insertion',
        floatLabelType: 'Never',
        width: '100%',
        change: onColorChange
    });
    insertionDrop.appendTo('#insertion-color');

    const deletionDrop: DropDownList = new DropDownList({
        dataSource: revisionColorData,
        fields: fields,
        value: 'byAuthor',
        placeholder: 'Deletion',
        floatLabelType: 'Never',
        width: '100%',
        change: onColorChange
    });
    deletionDrop.appendTo('#deletion-color');

    const insertedRowsDrop: DropDownList = new DropDownList({
        dataSource: revisionColorData,
        fields: fields,
        value: 'byAuthor',
        placeholder: 'Inserted Rows',
        floatLabelType: 'Never',
        width: '100%',
        change: onColorChange
    });
    insertedRowsDrop.appendTo('#inserted-rows-color');

    const deletedRowsDrop: DropDownList = new DropDownList({
        dataSource: revisionColorData,
        fields: fields,
        value: 'byAuthor',
        placeholder: 'Deleted Rows',
        floatLabelType: 'Never',
        width: '100%',
        change: onColorChange
    });
    deletedRowsDrop.appendTo('#deleted-rows-color');

    applyBtn.element.onclick = (): void => {
        if (container) {
            container.documentEditorSettings.revisionSettings = {
                insertRevisionColor: insertionDrop.value as string,
                deleteRevisionColor: deletionDrop.value as string,
                insertedRowColor: insertedRowsDrop.value as string,
                deletedRowColor: deletedRowsDrop.value as string
            };
        }
    };
};