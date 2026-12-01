import { loadCultureFiles } from '../common/culture-loader';
import { DocumentEditorContainer, Toolbar, Ribbon } from '@syncfusion/ej2-documenteditor';
import { TitleBar } from './title-bar';
import { ListView, SelectEventArgs } from '@syncfusion/ej2-lists';
import { ClickEventArgs } from '@syncfusion/ej2-navigations/src/toolbar/toolbar';
import { createSpinner, showSpinner, hideSpinner, Dialog } from '@syncfusion/ej2-popups';
import * as templateData from './data-insert-templates.json';

let Initial: Object = (<any>templateData).insertTemplates_Initial;
let CoverPage: Object = (<any>templateData).insertTemplates_CoverPage;
let Acceptance: Object = (<any>templateData).insertTemplates_Acceptance;
let Confidentiality: Object = (<any>templateData).insertTemplates_Confidentiality;
let IntellectualProp: Object = (<any>templateData).insertTemplates_IntellectualProp;
let Warranty: Object = (<any>templateData).insertTemplates_Warranty;
let ServiceLevels: Object = (<any>templateData).insertTemplates_ServiceLevels;
let ChangeControl: Object = (<any>templateData).insertTemplates_ChangeControl;
let SLATargets: Object = (<any>templateData).insertTemplates_SLATargets;

(window as any).default = (): void => {
    loadCultureFiles();
    let hostUrl: string = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
    let titleBar: TitleBar;
    let viewContainer: DocumentEditorContainer;

    let templateListData: { [key: string]: Object }[] = [
        {
            text: 'Cover Page',
            description: 'Provides the key details of the agreement.',
            category: 'Drag or click the template to insert.',
            htmlAttributes: { draggable: true },
            id: 1,
            SfdtObject: (<any>CoverPage)
        },
        {
            text: 'Acceptance',
            description: 'Defines the criteria for deliverable acceptance.',
            category: 'Drag or click the template to insert.',
            htmlAttributes: { draggable: true },
            id: 2,
            SfdtObject: (<any>Acceptance)
        },
        {
            text: 'Confidentiality & Data Protection',
            description: 'Governs confidential information, privacy, and data security requirements.',
            category: 'Drag or click the template to insert.',
            htmlAttributes: { draggable: true },
            id: 3,
            SfdtObject: (<any>Confidentiality)
        },
        {
            text: 'Intellectual Property',
            description: 'Establishes ownership of intellectual property rights.',
            category: 'Drag or click the template to insert.',
            htmlAttributes: { draggable: true },
            id: 4,
            SfdtObject: (<any>IntellectualProp)
        },
        {
            text: 'Warranty & Liability',
            description: 'Outlines warranty obligations and liability limitations.',
            category: 'Drag or click the template to insert.',
            htmlAttributes: { draggable: true },
            id: 5,
            SfdtObject: (<any>Warranty)
        },
        {
            text: 'Service Levels',
            description: 'Defines agreed service performance standards.',
            category: 'Drag or click the template to insert.',
            htmlAttributes: { draggable: true },
            id: 6,
            SfdtObject: (<any>ServiceLevels)
        },
        {
            text: 'Change Control & Subcontracting',
            description: 'Governs project changes and subcontracting arrangements.',
            category: 'Drag or click the template to insert.',
            htmlAttributes: { draggable: true },
            id: 7,
            SfdtObject: (<any>ChangeControl)
        },
        {
            text: 'SLA Targets',
            description: 'Specifies service response and resolution commitments.',
            category: 'Drag or click the template to insert.',
            htmlAttributes: { draggable: true },
            id: 8,
            SfdtObject: (<any>SLATargets)
        }
    ];

    let container: DocumentEditorContainer = new DocumentEditorContainer({
        serviceUrl: hostUrl, toolbarMode: 'Ribbon', enableToolbar: true, height: '100%',
        documentEditorSettings: { showRuler: true }, fileMenuItems: [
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
        ], fileMenuItemClick: function (args: ClickEventArgs) {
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
        }
    });
    DocumentEditorContainer.Inject(Toolbar, Ribbon);
    container.appendTo('#container');

    titleBar = new TitleBar(document.getElementById('documenteditor_titlebar'), container.documentEditor, true);
    container.documentEditor.resize();
    container.documentEditor.open(JSON.stringify((<any>Initial)));
    container.documentEditor.documentName = 'Insert Templates';
    titleBar.updateDocumentTitle();
    titleBar.showButtons(false);

    container.documentChange = (): void => {
        titleBar.updateDocumentTitle();
        container.documentEditor.focusIn();
    };
    titleBar.initializeRibbonSwitch(container);

    let listDivElement: HTMLElement = document.getElementById('listView');
    let listView: ListView = new ListView({
        dataSource: templateListData,
        fields: { text: 'text', tooltip: 'category' },
        cssClass: 'e-de-template-list',
        template: '<div class="doc-row" data-id="${id}">' +
            '<div class="doc-text">' +
            '<span class="doc-title" title="${text}">${text}</span>' +
            '<span class="doc-desc" title="${description}">${description}</span>' +
            '</div>' +
            '<button type="button" class="e-btn e-de-view-btn" data-id="${id}" title="View Template" aria-label="View Template">' +
            '<span class="e-icons e-eye"></span>' +
            '</button>' +
            '</div>'
    });
    listView.appendTo(listDivElement);

    function getSfdtObjectByText(searchText: string): Object {
        let item: any = templateListData.filter((obj: any): boolean => {
            return obj.text === searchText;
        })[0];
        return item ? item.SfdtObject : null;
    }

    function getSfdtObjectById(id: string | number): Object {
        let item: any = templateListData.filter((obj: any): boolean => {
            return obj.id.toString() === id.toString();
        })[0];
        return item ? item.SfdtObject : null;
    }

    function pasteSfdt(idOrText: string | number): void {
        let sfdtObj: Object = getSfdtObjectById(idOrText);
        if (!sfdtObj) {
            sfdtObj = getSfdtObjectByText(idOrText.toString());
        }
        if (sfdtObj != null) {
            container.documentEditor.editor.paste(JSON.stringify(sfdtObj));
            container.documentEditor.focusIn();
        }
        // Clear selection so drop position becomes the active cursor.
        listView.selectItem(undefined);
    }

    function openDoc(fragmentName: string): void {
        let sfdtObj: Object = getSfdtObjectByText(fragmentName);
        if (!sfdtObj) {
            return;
        }
        showTemplateDialog(fragmentName, sfdtObj);
    }

    let templateDialogObj: Dialog;
    let isDialogInitialized: boolean = false;

    function showTemplateDialog(fragmentName: string, sfdtObj: Object): void {
        if (!isDialogInitialized) {
            isDialogInitialized = true;
            let dialogContainer: HTMLElement = document.createElement('div');
            dialogContainer.style.display = 'block';
            dialogContainer.style.height = 'calc(100vh - 180px)';
            dialogContainer.id = 'view_container';
            document.body.appendChild(dialogContainer);
            templateDialogObj = new Dialog({
                width: '90%',
                height: '90%',
                isModal: true,
                zIndex: 3000,
                showCloseIcon: true,
                close: (): void => { }
            });
            templateDialogObj.appendTo('#view_container');
            let viewDivElement: HTMLElement = document.createElement('div');
            viewDivElement.id = 'viewContainer';
            viewDivElement.style.display = 'block';
            templateDialogObj.element.appendChild(viewDivElement);
            viewContainer = new DocumentEditorContainer({
                serviceUrl: hostUrl, height: '100%', enableToolbar: false,
                showPropertiesPane: false, restrictEditing: true, locale: 'en-US'
            });
            viewContainer.appendTo('#viewContainer');
        }
        templateDialogObj.header = '<span class="e-de-ctn-title" style="display: flow-root; padding-left: 15px; padding-top:5px; height:36px; line-height:26px; font-size:12px;">'+fragmentName+'</span>';
        templateDialogObj.show();
        setTimeout((): void => {
            viewContainer.documentEditor.open(JSON.stringify(sfdtObj));
            viewContainer.documentEditor.resize();
        }, 0);
    }

    // View Template button click handler
    listDivElement.addEventListener('click', (e: MouseEvent): void => {
        let target: HTMLElement = <HTMLElement>e.target;
        let button: HTMLElement = target.closest('.e-de-view-btn') as HTMLElement;
        if (button) {
            e.stopPropagation();
            e.preventDefault();
            let id: string = button.getAttribute('data-id');
            let row: any = templateListData.filter((x: any): boolean => {
                return x.id.toString() === id;
            })[0];
            if (row) {
                openDoc(row.text);
            }
        }
        else {
            let docText: HTMLElement = target.closest('.doc-row') as HTMLElement;
            if (docText) {
                e.stopPropagation();
                e.preventDefault();
                let id: string = docText.getAttribute('data-id');;
                let row: any = templateListData.filter(function (x) { return x.id.toString() === id; })[0];
                if (row) {
                    pasteSfdt(row.id);
                }
            }
        }
    });

    listDivElement.addEventListener('dragstart', (event: DragEvent): void => {
        let target: HTMLElement = <HTMLElement>event.target;
        let fragmentName: string = target.innerText.split('\n')[0];
        if (fragmentName) {
            event.dataTransfer.setData('Text', fragmentName);
            target.classList.add('de-drag-target');
        }
    });

    // Prevent default drag over for document editor element
    document.getElementById('container').addEventListener('dragover', (event: DragEvent): void => {
        event.preventDefault();
    });

    // Drop Event for document editor element
    document.getElementById('container').addEventListener('drop', (e: DragEvent): void => {
        let fragmentName: string = e.dataTransfer.getData('Text');
        container.documentEditor.selection.select({ x: e.offsetX, y: e.offsetY, extend: false });
        let row: any = templateListData.filter((x: any): boolean => {
            return x.text === fragmentName;
        })[0];
        if (row) {
            pasteSfdt(row.id);
        }
    });

    document.addEventListener('dragend', (event: DragEvent): void => {
        let target: HTMLElement = <HTMLElement>event.target;
        if (target && target.classList.contains('de-drag-target')) {
            target.classList.remove('de-drag-target');
        }
    });

    function formatSave(type: string): void {
        createSpinner({
            target: document.getElementById('container')
        });
        showSpinner(document.getElementById('container'));
        let format: string = type;
        let url: string = container.documentEditor.serviceUrl + 'Export';
        let http: XMLHttpRequest = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';

        let sfdt: Object = {
            Content: container.documentEditor.serialize(),
            Filename: container.documentEditor.documentName,
            Format: '.' + format,
        };

        http.onload = (): void => {
            if (http.status === 200) {
                let responseData: any = http.response;
                let blobUrl: string = URL.createObjectURL(responseData);
                let downloadLink: HTMLAnchorElement = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = container.documentEditor.documentName + '.' + format.toLowerCase();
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
};
