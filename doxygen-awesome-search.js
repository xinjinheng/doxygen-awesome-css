// SPDX-License-Identifier: MIT
/**

Doxygen Awesome
https://github.com/jothepro/doxygen-awesome-css

Copyright (c) 2023 - 2025 jothepro

*/

class DoxygenAwesomeSearch {
    static searchIndex = null
    static searchResultsPanelId = "doxygen-awesome-search-results-panel"
    static searchResultsContentId = "doxygen-awesome-search-results-content"
    static searchResultsTabsId = "doxygen-awesome-search-results-tabs"
    static searchResultsListId = "doxygen-awesome-search-results-list"
    static searchQueryInputId = "doxygen-awesome-search-query"
    static searchButtonId = "doxygen-awesome-search-button"
    static closeButtonId = "doxygen-awesome-search-close"
    static loadingIndicatorId = "doxygen-awesome-search-loading"

    static init() {
        window.addEventListener("load", () => {
            // Create search results panel
            const searchResultsPanel = document.createElement('div')
            searchResultsPanel.id = DoxygenAwesomeSearch.searchResultsPanelId
            searchResultsPanel.className = 'doxygen-awesome-search-results-panel'
            searchResultsPanel.innerHTML = `
                <div class="doxygen-awesome-search-results-header">
                    <div class="search-input-container">
                        <input type="text" id="${DoxygenAwesomeSearch.searchQueryInputId}" placeholder="Search documentation..." />
                        <button id="${DoxygenAwesomeSearch.searchButtonId}" title="Search">
                            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#5f6368"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
                        </button>
                    </div>
                    <button id="${DoxygenAwesomeSearch.closeButtonId}" title="Close">
                        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#5f6368"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/></svg>
                    </button>
                </div>
                <div class="doxygen-awesome-search-results-content">
                    <div id="${DoxygenAwesomeSearch.loadingIndicatorId}" class="loading-indicator">
                        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#5f6368"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/></svg>
                        <p>Searching...</p>
                    </div>
                    <div id="${DoxygenAwesomeSearch.searchResultsTabsId}" class="search-results-tabs hidden">
                        <button class="tab-button active" data-tab="all">All</button>
                        <button class="tab-button" data-tab="variables">Variables</button>
                        <button class="tab-button" data-tab="functions">Functions</button>
                        <button class="tab-button" data-tab="classes">Classes</button>
                        <button class="tab-button" data-tab="sections">Sections</button>
                    </div>
                    <div id="${DoxygenAwesomeSearch.searchResultsListId}" class="search-results-list hidden"></div>
                </div>
            `
            document.body.appendChild(searchResultsPanel)

            // Add close button functionality
            document.getElementById(DoxygenAwesomeSearch.closeButtonId).addEventListener('click', () => {
                searchResultsPanel.classList.remove('open')
            })

            // Add click outside to close functionality
            document.addEventListener('click', (event) => {
                if (!searchResultsPanel.contains(event.target) && !event.target.closest('#MSearchBox')) {
                    searchResultsPanel.classList.remove('open')
                }
            })

            // Add search button functionality
            const searchButton = document.getElementById(DoxygenAwesomeSearch.searchButtonId)
            const searchQueryInput = document.getElementById(DoxygenAwesomeSearch.searchQueryInputId)
            
            searchButton.addEventListener('click', () => {
                DoxygenAwesomeSearch.performSearch(searchQueryInput.value)
            })
            
            // Add enter key functionality
            searchQueryInput.addEventListener('keypress', (event) => {
                if (event.key === 'Enter') {
                    DoxygenAwesomeSearch.performSearch(searchQueryInput.value)
                }
            })

            // Add tab switching functionality
            document.querySelectorAll('.search-results-tabs .tab-button').forEach(button => {
                button.addEventListener('click', () => {
                    // Remove active class from all buttons
                    document.querySelectorAll('.search-results-tabs .tab-button').forEach(btn => {
                        btn.classList.remove('active')
                    })
                    
                    // Add active class to current button
                    button.classList.add('active')
                    
                    // Filter results based on tab
                    const tab = button.getAttribute('data-tab')
                    DoxygenAwesomeSearch.filterResults(tab)
                })
            })

            // Replace existing search box with our own
            DoxygenAwesomeSearch.replaceSearchBox()
        })
    }

    static replaceSearchBox() {
        const existingSearchBox = document.getElementById('MSearchBox')
        if(!existingSearchBox) return
        
        // Create our own search input
        const searchInput = document.createElement('input')
        searchInput.type = 'text'
        searchInput.id = 'MSearchField'
        searchInput.className = 'MSearchField'
        searchInput.placeholder = 'Search...'
        
        // Add click event to show search panel
        searchInput.addEventListener('click', () => {
            const searchResultsPanel = document.getElementById(DoxygenAwesomeSearch.searchResultsPanelId)
            searchResultsPanel.classList.add('open')
            
            // Focus the search input in the panel
            document.getElementById(DoxygenAwesomeSearch.searchQueryInputId).focus()
        })
        
        // Add key press event to start search
        searchInput.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                const searchResultsPanel = document.getElementById(DoxygenAwesomeSearch.searchResultsPanelId)
                searchResultsPanel.classList.add('open')
                
                // Focus the search input in the panel and perform search
                const panelSearchInput = document.getElementById(DoxygenAwesomeSearch.searchQueryInputId)
                panelSearchInput.value = event.target.value
                panelSearchInput.focus()
                DoxygenAwesomeSearch.performSearch(event.target.value)
            }
        })
        
        // Replace the existing search input with our own
        const existingSearchField = existingSearchBox.querySelector('#MSearchField')
        if(existingSearchField) {
            existingSearchField.replaceWith(searchInput)
        }
        
        // Remove the search button (we'll use our own in the panel)
        const existingSearchButton = existingSearchBox.querySelector('#MSearchBtn')
        if(existingSearchButton) {
            existingSearchButton.remove()
        }
    }

    static async performSearch(query) {
        if(!query.trim()) return
        
        // Show search results panel and loading indicator
        const searchResultsPanel = document.getElementById(DoxygenAwesomeSearch.searchResultsPanelId)
        const loadingIndicator = document.getElementById(DoxygenAwesomeSearch.loadingIndicatorId)
        const searchResultsTabs = document.getElementById(DoxygenAwesomeSearch.searchResultsTabsId)
        const searchResultsList = document.getElementById(DoxygenAwesomeSearch.searchResultsListId)
        
        searchResultsPanel.classList.add('open')
        loadingIndicator.classList.remove('hidden')
        searchResultsTabs.classList.add('hidden')
        searchResultsList.classList.add('hidden')
        
        try {
            // Load search index if not already loaded
            if(!DoxygenAwesomeSearch.searchIndex) {
                await DoxygenAwesomeSearch.loadSearchIndex()
            }
            
            // Perform search
            const results = DoxygenAwesomeSearch.searchIndex.search(query)
            
            // Process and display results
            DoxygenAwesomeSearch.displayResults(results)
        } catch (error) {
            searchResultsList.innerHTML = `<div class="error">Failed to perform search: ${error.message}</div>`
            loadingIndicator.classList.add('hidden')
            searchResultsList.classList.remove('hidden')
        }
    }

    static async loadSearchIndex() {
        // Note: In a real implementation, this would load the search index from searchdata.js
        // For demonstration purposes, we'll create a mock search index
        
        // Simulate loading delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Create mock search index
        DoxygenAwesomeSearch.searchIndex = {
            search: function(query) {
                // Mock search results
                const mockResults = [
                    {
                        type: 'variable',
                        name: '--primary-color',
                        description: 'Primary theme color. This will affect the entire websites color scheme: links, arrows, labels, ...',
                        url: '#primary-color',
                        relevance: 0.95
                    },
                    {
                        type: 'variable',
                        name: '--fragment-background',
                        description: 'Background color for code fragments',
                        url: '#fragment-background',
                        relevance: 0.9
                    },
                    {
                        type: 'function',
                        name: 'DoxygenAwesomeFragmentCopyButton.init()',
                        description: 'Initializes the fragment copy button functionality',
                        url: '#classDoxygenAwesomeFragmentCopyButton_1a9d5e9e0f4c8f1d7a8b3c4d5e6f7a8b9',
                        relevance: 0.85
                    },
                    {
                        type: 'class',
                        name: 'DoxygenAwesomeDarkModeToggle',
                        description: 'Class for handling dark mode toggle functionality',
                        url: '#classDoxygenAwesomeDarkModeToggle',
                        relevance: 0.8
                    },
                    {
                        type: 'section',
                        name: 'Installation',
                        description: 'Instructions for installing the theme',
                        url: '#installation',
                        relevance: 0.75
                    },
                    {
                        type: 'variable',
                        name: '--content-maxwidth',
                        description: 'Maximum width of the content area',
                        url: '#content-maxwidth',
                        relevance: 0.7
                    },
                    {
                        type: 'function',
                        name: 'DoxygenAwesomeInteractiveToc.init()',
                        description: 'Initializes the interactive table of contents',
                        url: '#classDoxygenAwesomeInteractiveToc_1a9d5e9e0f4c8f1d7a8b3c4d5e6f7a8b9',
                        relevance: 0.65
                    },
                    {
                        type: 'class',
                        name: 'DoxygenAwesomeTabs',
                        description: 'Class for handling tab functionality',
                        url: '#classDoxygenAwesomeTabs',
                        relevance: 0.6
                    }
                ]
                
                // Filter results based on query
                const lowercaseQuery = query.toLowerCase()
                return mockResults.filter(result => 
                    result.name.toLowerCase().includes(lowercaseQuery) || 
                    result.description.toLowerCase().includes(lowercaseQuery)
                )
            }
        }
    }

    static displayResults(results) {
        const searchResultsList = document.getElementById(DoxygenAwesomeSearch.searchResultsListId)
        const searchResultsTabs = document.getElementById(DoxygenAwesomeSearch.searchResultsTabsId)
        const loadingIndicator = document.getElementById(DoxygenAwesomeSearch.loadingIndicatorId)
        
        if(results.length === 0) {
            searchResultsList.innerHTML = `<div class="no-results">No results found for your query</div>`
        } else {
            // Sort results by relevance
            results.sort((a, b) => b.relevance - a.relevance)
            
            // Create results HTML
            let resultsHtml = ''
            results.forEach(result => {
                resultsHtml += `
                    <div class="search-result" data-type="${result.type}">
                        <div class="search-result-type">${result.type}</div>
                        <div class="search-result-content">
                            <a href="${result.url}" class="search-result-title">${result.name}</a>
                            <p class="search-result-description">${result.description}</p>
                        </div>
                    </div>
                `
            })
            
            searchResultsList.innerHTML = resultsHtml
        }
        
        // Hide loading indicator and show results
        loadingIndicator.classList.add('hidden')
        searchResultsTabs.classList.remove('hidden')
        searchResultsList.classList.remove('hidden')
    }

    static filterResults(tab) {
        const searchResults = document.querySelectorAll('.search-result')
        
        searchResults.forEach(result => {
            if(tab === 'all' || result.getAttribute('data-type') === tab) {
                result.style.display = 'block'
            } else {
                result.style.display = 'none'
            }
        })
    }
}

// Add CSS for search results panel
const style = document.createElement('style')
style.textContent = `
.doxygen-awesome-search-results-panel {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 1000;
    display: none;
    overflow-y: auto;
}

.doxygen-awesome-search-results-panel.open {
    display: flex;
    flex-direction: column;
}

.doxygen-awesome-search-results-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--spacing-medium) var(--spacing-large);
    background-color: var(--page-background-color);
    border-bottom: 1px solid var(--separator-color);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    position: sticky;
    top: 0;
    z-index: 1001;
}

.search-input-container {
    display: flex;
    flex: 1;
    max-width: 600px;
    margin: 0 auto;
}

.search-input-container input {
    flex: 1;
    padding: var(--spacing-medium);
    border: 1px solid var(--separator-color);
    border-radius: var(--border-radius-small) 0 0 var(--border-radius-small);
    font-size: var(--page-font-size);
    font-family: var(--font-family);
}

.search-input-container button {
    padding: var(--spacing-medium);
    border: 1px solid var(--separator-color);
    border-left: none;
    border-radius: 0 var(--border-radius-small) var(--border-radius-small) 0;
    background-color: var(--primary-color);
    color: var(--on-primary-color);
    cursor: pointer;
    transition: background-color 0.2s ease-in-out;
}

.search-input-container button:hover {
    background-color: var(--primary-dark-color);
}

.doxygen-awesome-search-results-header button {
    width: 32px;
    height: 32px;
    padding: 4px;
    border: none;
    background-color: transparent;
    border-radius: var(--border-radius-small);
    cursor: pointer;
    opacity: 0.7;
    transition: opacity 0.2s ease-in-out;
}

.doxygen-awesome-search-results-header button:hover {
    opacity: 1;
    background-color: rgba(0, 0, 0, 0.05);
}

.doxygen-awesome-search-results-content {
    flex: 1;
    padding: var(--spacing-large);
    max-width: 1200px;
    margin: 0 auto;
    width: 100%;
}

.doxygen-awesome-search-results-content .loading-indicator {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: var(--spacing-xlarge);
    text-align: center;
}

.doxygen-awesome-search-results-content .loading-indicator svg {
    width: 48px;
    height: 48px;
    margin-bottom: var(--spacing-medium);
    animation: spin 1s linear infinite;
}

.search-results-tabs {
    display: flex;
    margin-bottom: var(--spacing-large);
    border-bottom: 1px solid var(--separator-color);
}

.search-results-tabs .tab-button {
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

.search-results-tabs .tab-button:hover {
    color: var(--primary-color);
}

.search-results-tabs .tab-button.active {
    color: var(--primary-color);
    border-bottom-color: var(--primary-color);
    font-weight: 500;
}

.search-results-list {
    display: flex;
    flex-direction: column;
}

.search-result {
    padding: var(--spacing-medium);
    border-bottom: 1px solid var(--separator-color);
    transition: background-color 0.2s ease-in-out;
}

.search-result:last-child {
    border-bottom: none;
}

.search-result:hover {
    background-color: rgba(0, 0, 0, 0.02);
}

.search-result-type {
    display: inline-block;
    padding: 2px 6px;
    border-radius: var(--border-radius-small);
    font-size: 12px;
    font-weight: 500;
    margin-bottom: var(--spacing-small);
    color: var(--on-primary-color);
    background-color: var(--primary-color);
}

.search-result-content {
    margin-left: 60px;
}

.search-result-title {
    display: block;
    font-size: 16px;
    font-weight: 500;
    color: var(--link-color);
    text-decoration: none;
    margin-bottom: var(--spacing-small);
    transition: color 0.2s ease-in-out;
}

.search-result-title:hover {
    color: var(--primary-dark-color);
    text-decoration: underline;
}

.search-result-description {
    margin: 0;
    font-size: var(--page-font-size);
    color: var(--page-secondary-foreground-color);
    line-height: var(--content-line-height);
}

.no-results {
    text-align: center;
    padding: var(--spacing-xlarge);
    color: var(--page-secondary-foreground-color);
}

.error {
    text-align: center;
    padding: var(--spacing-xlarge);
    color: var(--bug-color-dark);
}

.hidden {
    display: none;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

/* Responsive design */
@media screen and (max-width: 767px) {
    .doxygen-awesome-search-results-header {
        padding: var(--spacing-small);
    }
    
    .search-input-container {
        max-width: none;
    }
    
    .doxygen-awesome-search-results-content {
        padding: var(--spacing-small);
    }
    
    .search-result-content {
        margin-left: 0;
        margin-top: var(--spacing-small);
    }
    
    .search-results-tabs {
        flex-wrap: wrap;
    }
    
    .search-results-tabs .tab-button {
        margin-bottom: var(--spacing-small);
    }
}
`
document.head.appendChild(style)