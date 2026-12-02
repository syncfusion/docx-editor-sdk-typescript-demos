import { loadCultureFiles } from '../common/culture-loader';
import { DocumentEditorContainer, Ribbon, Toolbar } from '@syncfusion/ej2-documenteditor';
import { MenuItemModel } from '@syncfusion/ej2-navigations';
import { TitleBar } from './title-bar';
import * as data from './data-default.json';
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
        toolbarMode: 'Ribbon',
        serviceUrl: hostUrl,
        enableToolbar: true,
        height: '100%',
        documentEditorSettings: { showRuler: true },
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
    DocumentEditorContainer.Inject(Toolbar, Ribbon);
    container.appendTo('#container');
    (window as any).container = container;

    // creating custom options
    let menuItems: MenuItemModel[] = [
        {
            text: 'Search In Google',
            id: 'search_in_google',
            iconCss: 'e-icons e-de-ctnr-find'
        }];
    // adding custom options
    container.documentEditor.contextMenu.addCustomMenu(menuItems, false);
    // custom options select event
    container.documentEditor.customContextMenuSelect = (args: any): void => {
        let item: any = args.id;
        handleCustomMenuId(item);
    };
    //  custom options hide/show functionality  
    container.documentEditor.customContextMenuBeforeOpen = (args: any): void => {
        let search: any = document.getElementById(args.ids[0]);
        search.style.display = 'none';
        let searchContent: string = container.documentEditor.selection.text;
        if ((!container.documentEditor.selection.isEmpty) && (/\S/.test(searchContent))) {
            search.style.display = 'block';
        }
    };
    // custom options functionality
    function handleCustomMenuId(item: string): void {
        let id: string = container.documentEditor.element.id;
        switch (item) {
            case id + 'search_in_google':
                let searchContent: string = container.documentEditor.selection.text;
                if (!container.documentEditor.selection.isEmpty && /\S/.test(searchContent)) {
                    window.open('http://google.com/search?q=' + searchContent);
                }
                break;
        }
    }

    let titleBar: TitleBar = new TitleBar(document.getElementById('documenteditor_titlebar'), container.documentEditor, true);
    container.documentEditor.open(JSON.stringify((<any>data)));
    container.documentEditor.documentName = 'Custom Context Menu';
    titleBar.updateDocumentTitle();

    container.documentChange = (): void => {
        titleBar.updateDocumentTitle();
        container.documentEditor.focusIn();
    };
    titleBar.initializeRibbonSwitch(container);
    titleBar.showButtons(false);
};
