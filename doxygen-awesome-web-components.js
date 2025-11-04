// SPDX-License-Identifier: MIT
/**

Doxygen Awesome
https://github.com/jothepro/doxygen-awesome-css

Copyright (c) 2023 - 2025 jothepro

*/

// Custom element for tab groups
class DoxygenTabGroup extends HTMLElement {
    constructor() {
        super()
        
        // Create shadow DOM
        this.attachShadow({ mode: 'open' })
        
        // Create default style
        const style = document.createElement('style')
        style.textContent = `
            :host {
                display: block;
                margin-bottom: var(--spacing-xlarge);
            }
            
            .tab-buttons {
                display: flex;
                border-bottom: 1px solid var(--separator-color);
                margin-bottom: var(--spacing-medium);
            }
            
            .tab-button {
                padding: var(--spacing-small) var(--spacing-medium);
                border: none;
                background-color: transparent;
                border-bottom: 2px solid transparent;
                cursor: pointer;
                font-size: var(--page-font-size);
                font-family: var(--font-family);
                margin-right: var(--spacing-medium);
                transition: all 0.2s ease-in-out;
            }
            
            .tab-button:hover {
                color: var(--primary-color);
            }
            
            .tab-button.active {
                color: var(--primary-color);
                border-bottom-color: var(--primary-color);
                font-weight: 500;
            }
            
            .tab-content {
                display: none;
            }
            
            .tab-content.active {
                display: block;
            }
        `
        
        // Create tab buttons container
        const tabButtons = document.createElement('div')
        tabButtons.className = 'tab-buttons'
        
        // Create tab content container
        const tabContentContainer = document.createElement('div')
        tabContentContainer.className = 'tab-content-container'
        
        // Append elements to shadow DOM
        this.shadowRoot.appendChild(style)
        this.shadowRoot.appendChild(tabButtons)
        this.shadowRoot.appendChild(tabContentContainer)
    }
    
    connectedCallback() {
        this.updateTabs()
    }
    
    static get observedAttributes() {
        return ['active-tab']
    }
    
    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'active-tab') {
            this.activateTab(newValue)
        }
    }
    
    updateTabs() {
        const tabButtons = this.shadowRoot.querySelector('.tab-buttons')
        const tabContentContainer = this.shadowRoot.querySelector('.tab-content-container')
        
        // Clear existing content
        tabButtons.innerHTML = ''
        tabContentContainer.innerHTML = ''
        
        // Get all tab children
        const tabs = this.querySelectorAll('doxygen-tab')
        
        // Create tab buttons and content
        tabs.forEach((tab, index) => {
            const tabName = tab.getAttribute('name')
            const tabTitle = tab.getAttribute('title') || tabName
            
            // Create tab button
            const tabButton = document.createElement('button')
            tabButton.className = 'tab-button'
            tabButton.textContent = tabTitle
            tabButton.setAttribute('data-tab', tabName)
            
            // Add click event listener
            tabButton.addEventListener('click', () => {
                this.activateTab(tabName)
            })
            
            tabButtons.appendChild(tabButton)
            
            // Create tab content
            const tabContent = document.createElement('div')
            tabContent.className = 'tab-content'
            tabContent.setAttribute('data-tab', tabName)
            
            // Clone tab content
            const tabContentClone = tab.cloneNode(true)
            tabContent.appendChild(tabContentClone)
            
            tabContentContainer.appendChild(tabContent)
        })
        
        // Activate default tab
        const activeTab = this.getAttribute('active-tab') || (tabs.length > 0 ? tabs[0].getAttribute('name') : '')
        this.activateTab(activeTab)
    }
    
    activateTab(tabName) {
        const tabButtons = this.shadowRoot.querySelectorAll('.tab-button')
        const tabContents = this.shadowRoot.querySelectorAll('.tab-content')
        
        // Update tab buttons
        tabButtons.forEach(button => {
            if (button.getAttribute('data-tab') === tabName) {
                button.classList.add('active')
            } else {
                button.classList.remove('active')
            }
        })
        
        // Update tab contents
        tabContents.forEach(content => {
            if (content.getAttribute('data-tab') === tabName) {
                content.classList.add('active')
            } else {
                content.classList.remove('active')
            }
        })
        
        // Update active-tab attribute
        this.setAttribute('active-tab', tabName)
    }
}

// Custom element for tabs
class DoxygenTab extends HTMLElement {
    constructor() {
        super()
        
        // Create shadow DOM
        this.attachShadow({ mode: 'open' })
    }
    
    connectedCallback() {
        // The tab content is handled by the parent tab group
    }
}

// Custom element for table of contents
class DoxygenToc extends HTMLElement {
    constructor() {
        super()
        
        // Create shadow DOM
        this.attachShadow({ mode: 'open' })
        
        // Create default style
        const style = document.createElement('style')
        style.textContent = `
            :host {
                display: block;
                width: 100%;
                max-width: 300px;
                background-color: var(--page-background-color);
                border: 1px solid var(--separator-color);
                border-radius: var(--border-radius-medium);
                padding: var(--spacing-medium);
                overflow-y: auto;
            }
            
            :host(.sticky) {
                position: sticky;
                top: var(--spacing-large);
            }
            
            .toc-header {
                font-size: var(--section-font-size);
                font-weight: 500;
                margin-bottom: var(--spacing-medium);
                padding-bottom: var(--spacing-small);
                border-bottom: 1px solid var(--separator-color);
            }
            
            .toc-list {
                list-style: none;
                padding: 0;
                margin: 0;
            }
            
            .toc-item {
                margin-bottom: var(--spacing-tiny);
            }
            
            .toc-item.level-1 {
                font-weight: 500;
            }
            
            .toc-item.level-2 {
                margin-left: var(--spacing-medium);
            }
            
            .toc-item.level-3 {
                margin-left: calc(var(--spacing-medium) * 2);
            }
            
            .toc-item a {
                color: var(--page-foreground-color);
                text-decoration: none;
                transition: color 0.2s ease-in-out;
            }
            
            .toc-item a:hover {
                color: var(--primary-color);
                text-decoration: underline;
            }
            
            .toc-item.active a {
                color: var(--primary-color);
                font-weight: 500;
            }
        `
        
        // Create header
        const header = document.createElement('div')
        header.className = 'toc-header'
        header.textContent = 'Table of Contents'
        
        // Create TOC list
        const tocList = document.createElement('ul')
        tocList.className = 'toc-list'
        
        // Append elements to shadow DOM
        this.shadowRoot.appendChild(style)
        this.shadowRoot.appendChild(header)
        this.shadowRoot.appendChild(tocList)
    }
    
    connectedCallback() {
        this.generateToc()
        this.addScrollListener()
    }
    
    generateToc() {
        const tocList = this.shadowRoot.querySelector('.toc-list')
        
        // Clear existing TOC
        tocList.innerHTML = ''
        
        // Get all headings in the document
        const headings = document.querySelectorAll('h1, h2, h3')
        
        // Generate TOC items
        headings.forEach(heading => {
            // Skip headings without id
            if (!heading.id) return
            
            // Determine heading level
            const level = parseInt(heading.tagName.substring(1))
            
            // Create TOC item
            const tocItem = document.createElement('li')
            tocItem.className = `toc-item level-${level}`
            
            // Create link
            const link = document.createElement('a')
            link.href = `#${heading.id}`
            link.textContent = heading.textContent
            
            // Add click event listener
            link.addEventListener('click', (event) => {
                event.preventDefault()
                document.getElementById(heading.id).scrollIntoView({ behavior: 'smooth' })
                this.updateActiveTocItem(heading.id)
            })
            
            tocItem.appendChild(link)
            tocList.appendChild(tocItem)
        })
    }
    
    addScrollListener() {
        // Add scroll listener to update active TOC item
        window.addEventListener('scroll', () => {
            const scrollPosition = window.scrollY + window.innerHeight / 3
            
            // Find the current active heading
            const headings = document.querySelectorAll('h1, h2, h3')
            let activeHeading = null
            
            for (let i = headings.length - 1; i >= 0; i--) {
                const heading = headings[i]
                if (heading.offsetTop <= scrollPosition) {
                    activeHeading = heading
                    break
                }
            }
            
            // Update active TOC item
            if (activeHeading) {
                this.updateActiveTocItem(activeHeading.id)
            }
        })
    }
    
    updateActiveTocItem(headingId) {
        const tocItems = this.shadowRoot.querySelectorAll('.toc-item')
        
        tocItems.forEach(item => {
            const link = item.querySelector('a')
            if (link.href.includes(`#${headingId}`)) {
                item.classList.add('active')
            } else {
                item.classList.remove('active')
            }
        })
    }
}

// Custom element for code blocks
class DoxygenCode extends HTMLElement {
    constructor() {
        super()
        
        // Create shadow DOM
        this.attachShadow({ mode: 'open' })
        
        // Create default style
        const style = document.createElement('style')
        style.textContent = `
            :host {
                display: block;
                position: relative;
                margin: var(--spacing-medium) 0;
                border-radius: var(--border-radius-medium);
                overflow: hidden;
            }
            
            pre {
                margin: 0;
                padding: var(--spacing-medium);
                background-color: var(--fragment-background);
                border: 1px solid var(--separator-color);
                border-radius: var(--border-radius-medium);
                overflow-x: auto;
                font-family: var(--font-family-monospace);
                font-size: var(--code-font-size);
                line-height: var(--code-line-height);
            }
            
            code {
                font-family: inherit;
                font-size: inherit;
                line-height: inherit;
            }
            
            .copy-button {
                position: absolute;
                top: var(--spacing-tiny);
                right: var(--spacing-tiny);
                padding: var(--spacing-tiny) var(--spacing-small);
                border: none;
                border-radius: var(--border-radius-small);
                background-color: rgba(0, 0, 0, 0.5);
                color: white;
                cursor: pointer;
                font-size: var(--code-font-size);
                opacity: 0;
                transition: opacity 0.2s ease-in-out;
            }
            
            :host(:hover) .copy-button {
                opacity: 1;
            }
            
            .copy-button:hover {
                background-color: rgba(0, 0, 0, 0.7);
            }
            
            .copy-button.copied {
                background-color: var(--success-color-dark);
                opacity: 1;
            }
            
            .language-label {
                position: absolute;
                bottom: var(--spacing-tiny);
                right: var(--spacing-tiny);
                padding: 2px 6px;
                border-radius: var(--border-radius-small);
                background-color: rgba(0, 0, 0, 0.5);
                color: white;
                font-size: 12px;
                font-family: var(--font-family-monospace);
            }
            
            .version-selector {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: var(--spacing-tiny) var(--spacing-small);
                background-color: var(--page-background-color);
                border-bottom: 1px solid var(--separator-color);
                font-family: var(--font-family);
                font-size: var(--page-font-size);
            }
            
            .version-selector select {
                padding: var(--spacing-tiny) var(--spacing-small);
                border: 1px solid var(--separator-color);
                border-radius: var(--border-radius-small);
                background-color: var(--page-background-color);
                font-family: inherit;
                font-size: inherit;
            }
        `
        
        // Create code container
        const codeContainer = document.createElement('div')
        codeContainer.className = 'code-container'
        
        // Append elements to shadow DOM
        this.shadowRoot.appendChild(style)
        this.shadowRoot.appendChild(codeContainer)
    }
    
    connectedCallback() {
        this.updateCodeBlock()
    }
    
    static get observedAttributes() {
        return ['language', 'version', 'versions']
    }
    
    attributeChangedCallback(name, oldValue, newValue) {
        this.updateCodeBlock()
    }
    
    updateCodeBlock() {
        const codeContainer = this.shadowRoot.querySelector('.code-container')
        
        // Clear existing content
        codeContainer.innerHTML = ''
        
        // Get attributes
        const language = this.getAttribute('language') || 'text'
        const version = this.getAttribute('version') || '1.0'
        const versions = this.getAttribute('versions') ? this.getAttribute('versions').split(',') : ['1.0']
        
        // Create version selector if multiple versions are available
        if (versions.length > 1) {
            const versionSelector = document.createElement('div')
            versionSelector.className = 'version-selector'
            
            const label = document.createElement('span')
            label.textContent = 'Version:'
            
            const select = document.createElement('select')
            
            versions.forEach(v => {
                const option = document.createElement('option')
                option.value = v
                option.textContent = v
                if (v === version) {
                    option.selected = true
                }
            })
            
            select.addEventListener('change', (event) => {
                this.setAttribute('version', event.target.value)
            })
            
            versionSelector.appendChild(label)
            versionSelector.appendChild(select)
            
            codeContainer.appendChild(versionSelector)
        }
        
        // Create pre element
        const pre = document.createElement('pre')
        pre.className = `fragment ${language}`
        
        // Create code element
        const code = document.createElement('code')
        code.className = `language-${language}`
        
        // Get code content from slot
        const slot = document.createElement('slot')
        code.appendChild(slot)
        
        // Add copy button
        const copyButton = document.createElement('button')
        copyButton.className = 'copy-button'
        copyButton.textContent = 'Copy'
        
        // Add copy functionality
        copyButton.addEventListener('click', async () => {
            // Get code content
            const codeContent = this.textContent.trim()
            
            try {
                // Copy to clipboard
                await navigator.clipboard.writeText(codeContent)
                
                // Show copied state
                copyButton.textContent = 'Copied!'
                copyButton.classList.add('copied')
                
                // Reset after 2 seconds
                setTimeout(() => {
                    copyButton.textContent = 'Copy'
                    copyButton.classList.remove('copied')
                }, 2000)
            } catch (error) {
                console.error('Failed to copy code:', error)
            }
        })
        
        // Add language label
        const languageLabel = document.createElement('div')
        languageLabel.className = 'language-label'
        languageLabel.textContent = language
        
        // Append elements
        pre.appendChild(code)
        pre.appendChild(copyButton)
        pre.appendChild(languageLabel)
        
        codeContainer.appendChild(pre)
        
        // Apply syntax highlighting if Prism is available
        if (window.Prism) {
            Prism.highlightElement(code)
        }
    }
}

// Define custom elements
customElements.define('doxygen-tab-group', DoxygenTabGroup)
customElements.define('doxygen-tab', DoxygenTab)
customElements.define('doxygen-toc', DoxygenToc)
customElements.define('doxygen-code', DoxygenCode)