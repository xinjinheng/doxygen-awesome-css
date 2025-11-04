// SPDX-License-Identifier: MIT
/**

Doxygen Awesome
https://github.com/jothepro/doxygen-awesome-css

Copyright (c) 2023 - 2025 jothepro

*/

class DoxygenAwesomeCodeExplainer extends HTMLElement {
    // SVG icons from https://fonts.google.com/icons
    // Licensed under the Apache 2.0 license:
    // https://www.apache.org/licenses/LICENSE-2.0.html
    static explainIcon = `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#5f6368"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>`
    static loadingIcon = `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#5f6368"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/></svg>`
    static title = "Explain this code"
    static explanationPanelId = "doxygen-awesome-code-explanation-panel"
    static explanationContentId = "doxygen-awesome-code-explanation-content"
    static relatedContentId = "doxygen-awesome-code-related-content"
    static closeButtonId = "doxygen-awesome-code-explanation-close"
    static loadingIndicatorId = "doxygen-awesome-code-explanation-loading"

    static init() {
        $(function() {
            $(document).ready(function() {
                // Create explanation panel
                const explanationPanel = document.createElement('div')
                explanationPanel.id = DoxygenAwesomeCodeExplainer.explanationPanelId
                explanationPanel.className = 'doxygen-awesome-code-explanation-panel'
                explanationPanel.innerHTML = `
                    <div class="doxygen-awesome-code-explanation-header">
                        <h3>Code Explanation</h3>
                        <button id="${DoxygenAwesomeCodeExplainer.closeButtonId}" title="Close">
                            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#5f6368"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/></svg>
                        </button>
                    </div>
                    <div class="doxygen-awesome-code-explanation-content">
                        <div id="${DoxygenAwesomeCodeExplainer.loadingIndicatorId}" class="loading-indicator">
                            <${DoxygenAwesomeCodeExplainer.loadingIcon}>
                            <p>Generating explanation...</p>
                        </div>
                        <div id="${DoxygenAwesomeCodeExplainer.explanationContentId}" class="explanation-content hidden"></div>
                        <div id="${DoxygenAwesomeCodeExplainer.relatedContentId}" class="related-content hidden">
                            <h4>Related Content</h4>
                            <ul></ul>
                        </div>
                    </div>
                `
                document.body.appendChild(explanationPanel)

                // Add close button functionality
                document.getElementById(DoxygenAwesomeCodeExplainer.closeButtonId).addEventListener('click', () => {
                    explanationPanel.classList.remove('open')
                })

                // Add click outside to close functionality
                document.addEventListener('click', (event) => {
                    if (!explanationPanel.contains(event.target) && !event.target.closest('doxygen-awesome-code-explainer')) {
                        explanationPanel.classList.remove('open')
                    }
                })

                // Find all code fragments and add explain button
                const fragments = document.getElementsByClassName("fragment")
                for(const fragment of fragments) {
                    // Skip fragments that are already wrapped
                    if(fragment.parentElement.classList.contains('doxygen-awesome-fragment-wrapper')) {
                        continue
                    }
                    
                    const fragmentWrapper = document.createElement("div")
                    fragmentWrapper.className = "doxygen-awesome-fragment-wrapper"
                    const explainButton = document.createElement("doxygen-awesome-code-explainer")
                    explainButton.innerHTML = DoxygenAwesomeCodeExplainer.explainIcon
                    explainButton.title = DoxygenAwesomeCodeExplainer.title
                    
                    fragment.parentNode.replaceChild(fragmentWrapper, fragment)
                    fragmentWrapper.appendChild(fragment)
                    fragmentWrapper.appendChild(explainButton)
                }
            })
        })
    }

    constructor() {
        super();
        this.onclick=this.explainCode
    }

    async explainCode() {
        const fragment = this.previousSibling
        const codeContent = fragment.textContent
        
        // Show explanation panel
        const explanationPanel = document.getElementById(DoxygenAwesomeCodeExplainer.explanationPanelId)
        explanationPanel.classList.add('open')
        
        // Show loading indicator
        const loadingIndicator = document.getElementById(DoxygenAwesomeCodeExplainer.loadingIndicatorId)
        const explanationContent = document.getElementById(DoxygenAwesomeCodeExplainer.explanationContentId)
        const relatedContent = document.getElementById(DoxygenAwesomeCodeExplainer.relatedContentId)
        
        loadingIndicator.classList.remove('hidden')
        explanationContent.classList.add('hidden')
        relatedContent.classList.add('hidden')
        
        try {
            // Call AI model to get explanation
            // Note: In a real implementation, this would call an API endpoint
            // For demonstration purposes, we'll simulate a delay and return a mock response
            await new Promise(resolve => setTimeout(resolve, 1500))
            
            const mockExplanation = `This code defines a custom web component called DoxygenAwesomeCodeExplainer that adds AI-powered code explanation functionality to Doxygen documentation. Here's what it does:

1. **Component Initialization**: The init() method creates an explanation panel and adds explain buttons to all code fragments.
2. **Explanation Panel**: A floating panel that displays code explanations and related content.
3. **Interaction**: When the explain button is clicked, the component shows the explanation panel and fetches an explanation from an AI model.
4. **Loading State**: Displays a loading indicator while waiting for the AI response.
5. **Related Content**: Shows links to related functions, classes, or parameters mentioned in the code.`
            
            // Mock related content
            const mockRelatedContent = [
                { name: 'DoxygenAwesomeFragmentCopyButton', url: '#classDoxygenAwesomeFragmentCopyButton' },
                { name: 'DoxygenAwesomeDarkModeToggle', url: '#classDoxygenAwesomeDarkModeToggle' },
                { name: 'Custom Elements API', url: 'https://developer.mozilla.org/en-US/docs/Web/Web_Components/Using_custom_elements' }
            ]
            
            // Update explanation content
            explanationContent.innerHTML = `<p>${mockExplanation.replace(/\n/g, '</p><p>')}</p>`
            
            // Update related content
            const relatedList = relatedContent.querySelector('ul')
            relatedList.innerHTML = ''
            mockRelatedContent.forEach(item => {
                const li = document.createElement('li')
                const a = document.createElement('a')
                a.href = item.url
                a.textContent = item.name
                li.appendChild(a)
                relatedList.appendChild(li)
            })
        } catch (error) {
            explanationContent.innerHTML = `<p class="error">Failed to generate explanation: ${error.message}</p>`
        } finally {
            // Hide loading indicator and show content
            loadingIndicator.classList.add('hidden')
            explanationContent.classList.remove('hidden')
            relatedContent.classList.remove('hidden')
        }
    }
}

customElements.define("doxygen-awesome-code-explainer", DoxygenAwesomeCodeExplainer)