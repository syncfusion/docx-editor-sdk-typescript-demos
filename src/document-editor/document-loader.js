define(["require", "exports"], function (require, exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DocumentLoader = void 0;
    var DocumentLoader = (function () {
        function DocumentLoader(documentEditor) {
            this.hostUrl = 'http://localhost:62529/';
            this.documentEditor = undefined;
            this.documentEditor = documentEditor;
        }
        DocumentLoader.prototype.loadDefault = function (defaultDocument) {
            this.documentEditor.open(JSON.stringify(defaultDocument));
        };
        DocumentLoader.prototype.loadFile = function (path) {
            var _this = this;
            var baseUrl = this.hostUrl + 'api/documenteditor/import';
            var httpRequest = new XMLHttpRequest();
            httpRequest.open('POST', baseUrl, true);
            var waitingPopUp = document.getElementById('waiting-popup');
            var inActiveDiv = document.getElementById('popup-overlay');
            this.documentEditor.isReadOnly = true;
            waitingPopUp.style.display = 'block';
            inActiveDiv.style.display = 'block';
            httpRequest.onreadystatechange = function () {
                if (httpRequest.readyState === 4) {
                    if (httpRequest.status === 200 || httpRequest.status === 304) {
                        _this.documentEditor.open(httpRequest.responseText);
                        waitingPopUp.style.display = 'none';
                        inActiveDiv.style.display = 'none';
                    }
                    else {
                        waitingPopUp.style.display = 'none';
                        inActiveDiv.style.display = 'none';
                        console.error(httpRequest.response);
                    }
                }
            };
            var formData = new FormData();
            formData.append('files', path);
            this.documentEditor.documentName = path.name.substr(0, path.name.lastIndexOf('.'));
            httpRequest.send(formData);
        };
        DocumentLoader.prototype.destroy = function () {
            this.documentEditor = undefined;
            this.hostUrl = undefined;
        };
        return DocumentLoader;
    }());
    exports.DocumentLoader = DocumentLoader;
});
