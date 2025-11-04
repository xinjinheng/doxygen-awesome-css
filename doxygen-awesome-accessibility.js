// SPDX-License-Identifier: MIT
/**

Doxygen Awesome
https://github.com/jothepro/doxygen-awesome-css

Copyright (c) 2023 - 2025 jothepro

*/

class DoxygenAwesomeAccessibility {
    static complianceReportId = "doxygen-awesome-accessibility-report"
    static complianceReportButtonId = "doxygen-awesome-accessibility-button"

    static init() {
        // Add accessibility button to the page
        const accessibilityButton = document.createElement('button')
        accessibilityButton.id = DoxygenAwesomeAccessibility.complianceReportButtonId
        accessibilityButton.className = 'doxygen-awesome-accessibility-button'
        accessibilityButton.title = 'Generate Accessibility Compliance Report'
        accessibilityButton.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#5f6368">
                <path d="M0 0h24v24H0V0z" fill="none"/>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
            </svg>
        `
        
        // Add click event to generate report
        accessibilityButton.addEventListener('click', () => {
            DoxygenAwesomeAccessibility.generateComplianceReport()
        })
        
        // Add button to the page
        document.body.appendChild(accessibilityButton)
        
        // Add keyboard navigation support for anchor links
        DoxygenAwesomeAccessibility.addKeyboardNavigationSupport()
        
        // Auto-generate alt text for images
        DoxygenAwesomeAccessibility.autoGenerateAltText()
        
        // Add structured labels to complex tables
        DoxygenAwesomeAccessibility.addTableStructuredLabels()
    }

    static addKeyboardNavigationSupport() {
        // Add keyboard navigation support for anchor links
        document.querySelectorAll('.anchorlink').forEach(anchor => {
            // Add tabindex to make it focusable
            anchor.setAttribute('tabindex', '0')
            
            // Add keydown event listener to handle Enter key
            anchor.addEventListener('keydown', (event) => {
                if (event.key === 'Enter') {
                    event.preventDefault()
                    anchor.click()
                }
            })
        })
    }

    static autoGenerateAltText() {
        // Auto-generate alt text for images without it
        document.querySelectorAll('img:not([alt])').forEach(img => {
            // Try to generate alt text from filename or parent context
            let altText = ''
            
            // Get filename from src
            if (img.src) {
                const filename = img.src.split('/').pop().split('.')[0]
                // Convert filename to readable text
                altText = filename.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
            }
            
            // If no src, try to get from parent context
            if (!altText && img.parentElement) {
                if (img.parentElement.tagName === 'A') {
                    altText = `Link icon`
                } else if (img.parentElement.classList.contains('title')) {
                    altText = `Title icon`
                } else {
                    altText = `Image`
                }
            }
            
            // Set the alt text
            img.setAttribute('alt', altText)
        })
    }

    static addTableStructuredLabels() {
        // Add structured labels to complex tables
        document.querySelectorAll('table').forEach(table => {
            // Check if table is complex (has multiple header rows or columns)
            const hasMultipleHeaders = table.querySelectorAll('thead tr').length > 1
            const hasMultipleColumns = table.querySelectorAll('thead th').length > 3
            
            if (hasMultipleHeaders || hasMultipleColumns) {
                // Add caption if not present
                if (!table.querySelector('caption')) {
                    const caption = document.createElement('caption')
                    caption.textContent = 'Data table'
                    table.insertBefore(caption, table.firstChild)
                }
                
                // Add scope attributes to header cells
                table.querySelectorAll('th').forEach(th => {
                    if (!th.hasAttribute('scope')) {
                        // Determine if it's a row or column header
                        const isRowHeader = th.parentElement.tagName === 'TR' && th.cellIndex === 0
                        th.setAttribute('scope', isRowHeader ? 'row' : 'col')
                    }
                })
            }
        })
    }

    static generateComplianceReport() {
        // Create compliance report panel
        const reportPanel = document.createElement('div')
        reportPanel.id = DoxygenAwesomeAccessibility.complianceReportId
        reportPanel.className = 'doxygen-awesome-accessibility-report'
        
        // Create report header
        const reportHeader = document.createElement('div')
        reportHeader.className = 'report-header'
        reportHeader.innerHTML = `
            <h2>Accessibility Compliance Report</h2>
            <button class="close-button" title="Close">
                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#5f6368">
                    <path d="M0 0h24v24H0V0z" fill="none"/>
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/>
                </svg>
            </button>
        `
        
        // Add close button functionality
        reportHeader.querySelector('.close-button').addEventListener('click', () => {
            reportPanel.remove()
        })
        
        // Create report content
        const reportContent = document.createElement('div')
        reportContent.className = 'report-content'
        
        // Generate compliance checks
        const complianceChecks = DoxygenAwesomeAccessibility.performComplianceChecks()
        
        // Create report sections
        let reportSectionsHtml = ''
        
        // Color contrast section
        const colorContrastChecks = complianceChecks.filter(check => check.category === 'color-contrast')
        reportSectionsHtml += `
            <div class="report-section">
                <h3>Color Contrast</h3>
                <div class="section-summary">
                    <span class="passed">${colorContrastChecks.filter(c => c.passed).length} passed</span>
                    <span class="failed">${colorContrastChecks.filter(c => !c.passed).length} failed</span>
                </div>
                <div class="section-details">
                    ${colorContrastChecks.map(check => `
                        <div class="check-item ${check.passed ? 'passed' : 'failed'}">
                            <div class="check-label">${check.label}</div>
                            <div class="check-description">${check.description}</div>
                            ${check.suggestion ? `<div class="check-suggestion">Suggestion: ${check.suggestion}</div>` : ''}
                        </div>
                    `).join('')}
                </div>
            </div>
        `
        
        // Keyboard navigation section
        const keyboardNavigationChecks = complianceChecks.filter(check => check.category === 'keyboard-navigation')
        reportSectionsHtml += `
            <div class="report-section">
                <h3>Keyboard Navigation</h3>
                <div class="section-summary">
                    <span class="passed">${keyboardNavigationChecks.filter(c => c.passed).length} passed</span>
                    <span class="failed">${keyboardNavigationChecks.filter(c => !c.passed).length} failed</span>
                </div>
                <div class="section-details">
                    ${keyboardNavigationChecks.map(check => `
                        <div class="check-item ${check.passed ? 'passed' : 'failed'}">
                            <div class="check-label">${check.label}</div>
                            <div class="check-description">${check.description}</div>
                            ${check.suggestion ? `<div class="check-suggestion">Suggestion: ${check.suggestion}</div>` : ''}
                        </div>
                    `).join('')}
                </div>
            </div>
        `
        
        // Image accessibility section
        const imageAccessibilityChecks = complianceChecks.filter(check => check.category === 'image-accessibility')
        reportSectionsHtml += `
            <div class="report-section">
                <h3>Image Accessibility</h3>
                <div class="section-summary">
                    <span class="passed">${imageAccessibilityChecks.filter(c => c.passed).length} passed</span>
                    <span class="failed">${imageAccessibilityChecks.filter(c => !c.passed).length} failed</span>
                </div>
                <div class="section-details">
                    ${imageAccessibilityChecks.map(check => `
                        <div class="check-item ${check.passed ? 'passed' : 'failed'}">
                            <div class="check-label">${check.label}</div>
                            <div class="check-description">${check.description}</div>
                            ${check.suggestion ? `<div class="check-suggestion">Suggestion: ${check.suggestion}</div>` : ''}
                        </div>
                    `).join('')}
                </div>
            </div>
        `
        
        // Table accessibility section
        const tableAccessibilityChecks = complianceChecks.filter(check => check.category === 'table-accessibility')
        reportSectionsHtml += `
            <div class="report-section">
                <h3>Table Accessibility</h3>
                <div class="section-summary">
                    <span class="passed">${tableAccessibilityChecks.filter(c => c.passed).length} passed</span>
                    <span class="failed">${tableAccessibilityChecks.filter(c => !c.passed).length} failed</span>
                </div>
                <div class="section-details">
                    ${tableAccessibilityChecks.map(check => `
                        <div class="check-item ${check.passed ? 'passed' : 'failed'}">
                            <div class="check-label">${check.label}</div>
                            <div class="check-description">${check.description}</div>
                            ${check.suggestion ? `<div class="check-suggestion">Suggestion: ${check.suggestion}</div>` : ''}
                        </div>
                    `).join('')}
                </div>
            </div>
        `
        
        // Add report sections to content
        reportContent.innerHTML = reportSectionsHtml
        
        // Append header and content to panel
        reportPanel.appendChild(reportHeader)
        reportPanel.appendChild(reportContent)
        
        // Add panel to body
        document.body.appendChild(reportPanel)
    }

    static performComplianceChecks() {
        const checks = []
        
        // Check color contrast for CSS variables
        checks.push(...DoxygenAwesomeAccessibility.checkColorContrast())
        
        // Check keyboard navigation support
        checks.push(...DoxygenAwesomeAccessibility.checkKeyboardNavigation())
        
        // Check image accessibility
        checks.push(...DoxygenAwesomeAccessibility.checkImageAccessibility())
        
        // Check table accessibility
        checks.push(...DoxygenAwesomeAccessibility.checkTableAccessibility())
        
        return checks
    }

    static checkColorContrast() {
        const checks = []
        
        // Get all CSS variables
        const cssVariables = DoxygenAwesomeAccessibility.getAllCssVariables()
        
        // Check primary color contrast with page background
        const primaryColor = cssVariables['--primary-color']
        const pageBackgroundColor = cssVariables['--page-background-color']
        
        if (primaryColor && pageBackgroundColor) {
            const contrastRatio = DoxygenAwesomeAccessibility.calculateContrastRatio(primaryColor, pageBackgroundColor)
            const passed = contrastRatio >= 4.5
            
            checks.push({
                category: 'color-contrast',
                label: 'Primary color contrast with page background',
                description: `Contrast ratio: ${contrastRatio.toFixed(2)}`,
                passed,
                suggestion: passed ? '' : `Increase contrast ratio to at least 4.5. Current ratio: ${contrastRatio.toFixed(2)}`
            })
        }
        
        // Check link color contrast with page background
        const linkColor = cssVariables['--link-color']
        
        if (linkColor && pageBackgroundColor) {
            const contrastRatio = DoxygenAwesomeAccessibility.calculateContrastRatio(linkColor, pageBackgroundColor)
            const passed = contrastRatio >= 4.5
            
            checks.push({
                category: 'color-contrast',
                label: 'Link color contrast with page background',
                description: `Contrast ratio: ${contrastRatio.toFixed(2)}`,
                passed,
                suggestion: passed ? '' : `Increase contrast ratio to at least 4.5. Current ratio: ${contrastRatio.toFixed(2)}`
            })
        }
        
        // Check text color contrast with page background
        const textColor = cssVariables['--page-foreground-color']
        
        if (textColor && pageBackgroundColor) {
            const contrastRatio = DoxygenAwesomeAccessibility.calculateContrastRatio(textColor, pageBackgroundColor)
            const passed = contrastRatio >= 7
            
            checks.push({
                category: 'color-contrast',
                label: 'Text color contrast with page background',
                description: `Contrast ratio: ${contrastRatio.toFixed(2)}`,
                passed,
                suggestion: passed ? '' : `Increase contrast ratio to at least 7. Current ratio: ${contrastRatio.toFixed(2)}`
            })
        }
        
        return checks
    }

    static checkKeyboardNavigation() {
        const checks = []
        
        // Check if all anchor links are focusable
        const anchorLinks = document.querySelectorAll('.anchorlink')
        const nonFocusableAnchors = Array.from(anchorLinks).filter(anchor => !anchor.hasAttribute('tabindex') && anchor.getAttribute('href'))
        
        checks.push({
            category: 'keyboard-navigation',
            label: 'All anchor links are focusable',
            description: `Found ${nonFocusableAnchors.length} non-focusable anchor links out of ${anchorLinks.length} total`,
            passed: nonFocusableAnchors.length === 0,
            suggestion: nonFocusableAnchors.length > 0 ? 'Add tabindex="0" to non-focusable anchor links' : ''
        })
        
        // Check if all interactive elements are focusable
        const interactiveElements = document.querySelectorAll('button, input, select, textarea, [role="button"]')
        const nonFocusableInteractive = Array.from(interactiveElements).filter(el => !el.hasAttribute('tabindex') && !el.disabled)
        
        checks.push({
            category: 'keyboard-navigation',
            label: 'All interactive elements are focusable',
            description: `Found ${nonFocusableInteractive.length} non-focusable interactive elements out of ${interactiveElements.length} total`,
            passed: nonFocusableInteractive.length === 0,
            suggestion: nonFocusableInteractive.length > 0 ? 'Add tabindex="0" to non-focusable interactive elements' : ''
        })
        
        return checks
    }

    static checkImageAccessibility() {
        const checks = []
        
        // Check if all images have alt text
        const images = document.querySelectorAll('img')
        const imagesWithoutAlt = Array.from(images).filter(img => !img.hasAttribute('alt'))
        
        checks.push({
            category: 'image-accessibility',
            label: 'All images have alt text',
            description: `Found ${imagesWithoutAlt.length} images without alt text out of ${images.length} total`,
            passed: imagesWithoutAlt.length === 0,
            suggestion: imagesWithoutAlt.length > 0 ? 'Add alt text to images without it' : ''
        })
        
        // Check if alt text is descriptive
        const imagesWithAlt = Array.from(images).filter(img => img.hasAttribute('alt'))
        const imagesWithNonDescriptiveAlt = imagesWithAlt.filter(img => 
            img.getAttribute('alt').trim() === '' ||
            img.getAttribute('alt').toLowerCase() === 'image' ||
            img.getAttribute('alt').toLowerCase() === 'photo' ||
            img.getAttribute('alt').toLowerCase() === 'pic' ||
            img.getAttribute('alt').toLowerCase() === 'picture'
        )
        
        checks.push({
            category: 'image-accessibility',
            label: 'Images have descriptive alt text',
            description: `Found ${imagesWithNonDescriptiveAlt.length} images with non-descriptive alt text out of ${imagesWithAlt.length} total`,
            passed: imagesWithNonDescriptiveAlt.length === 0,
            suggestion: imagesWithNonDescriptiveAlt.length > 0 ? 'Provide descriptive alt text for images' : ''
        })
        
        return checks
    }

    static checkTableAccessibility() {
        const checks = []
        
        // Check if all tables have captions
        const tables = document.querySelectorAll('table')
        const tablesWithoutCaption = Array.from(tables).filter(table => !table.querySelector('caption'))
        
        checks.push({
            category: 'table-accessibility',
            label: 'All tables have captions',
            description: `Found ${tablesWithoutCaption.length} tables without captions out of ${tables.length} total`,
            passed: tablesWithoutCaption.length === 0,
            suggestion: tablesWithoutCaption.length > 0 ? 'Add captions to tables without them' : ''
        })
        
        // Check if all table headers have scope attributes
        const tableHeaders = document.querySelectorAll('th')
        const headersWithoutScope = Array.from(tableHeaders).filter(th => !th.hasAttribute('scope'))
        
        checks.push({
            category: 'table-accessibility',
            label: 'All table headers have scope attributes',
            description: `Found ${headersWithoutScope.length} table headers without scope attributes out of ${tableHeaders.length} total`,
            passed: headersWithoutScope.length === 0,
            suggestion: headersWithoutScope.length > 0 ? 'Add scope attributes to table headers' : ''
        })
        
        return checks
    }

    static getAllCssVariables() {
        const variables = {}
        const styleSheets = document.styleSheets
        
        for (const styleSheet of styleSheets) {
            try {
                const rules = styleSheet.cssRules || styleSheet.rules
                
                for (const rule of rules) {
                    if (rule.type === CSSRule.STYLE_RULE) {
                        const style = rule.style
                        
                        for (let i = 0; i < style.length; i++) {
                            const property = style[i]
                            
                            if (property.startsWith('--')) {
                                variables[property] = style.getPropertyValue(property)
                            }
                        }
                    }
                }
            } catch (error) {
                // Skip cross-origin style sheets
            }
        }
        
        return variables
    }

    static calculateContrastRatio(color1, color2) {
        // Convert colors to RGB
        const rgb1 = DoxygenAwesomeAccessibility.hexToRgb(color1)
        const rgb2 = DoxygenAwesomeAccessibility.hexToRgb(color2)
        
        if (!rgb1 || !rgb2) return 0
        
        // Convert RGB to relative luminance
        const lum1 = DoxygenAwesomeAccessibility.calculateRelativeLuminance(rgb1)
        const lum2 = DoxygenAwesomeAccessibility.calculateRelativeLuminance(rgb2)
        
        // Calculate contrast ratio
        const lighter = Math.max(lum1, lum2)
        const darker = Math.min(lum1, lum2)
        
        return (lighter + 0.05) / (darker + 0.05)
    }

    static hexToRgb(hex) {
        // Remove # if present
        hex = hex.replace(/^#/, '')
        
        // Parse hex values
        const r = parseInt(hex.substring(0, 2), 16)
        const g = parseInt(hex.substring(2, 4), 16)
        const b = parseInt(hex.substring(4, 6), 16)
        
        // Return RGB object
        return { r, g, b }
    }

    static calculateRelativeLuminance(rgb) {
        // Convert RGB to linear values
        const r = DoxygenAwesomeAccessibility.toLinear(rgb.r / 255)
        const g = DoxygenAwesomeAccessibility.toLinear(rgb.g / 255)
        const b = DoxygenAwesomeAccessibility.toLinear(rgb.b / 255)
        
        // Calculate relative luminance
        return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }

    static toLinear(value) {
        if (value <= 0.03928) {
            return value / 12.92
        } else {
            return Math.pow((value + 0.055) / 1.055, 2.4)
        }
    }
}

// Add CSS for accessibility button and report
const style = document.createElement('style')
style.textContent = `
.doxygen-awesome-accessibility-button {
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background-color: var(--primary-color);
    color: var(--on-primary-color);
    border: none;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
    cursor: pointer;
    z-index: 1000;
    transition: background-color 0.2s ease-in-out;
}

.doxygen-awesome-accessibility-button:hover {
    background-color: var(--primary-dark-color);
}

.doxygen-awesome-accessibility-report {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 1001;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
}

.report-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--spacing-medium) var(--spacing-large);
    background-color: var(--page-background-color);
    border-bottom: 1px solid var(--separator-color);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    position: sticky;
    top: 0;
    z-index: 1002;
}

.report-header h2 {
    margin: 0;
    font-size: var(--header-font-size);
    color: var(--page-foreground-color);
}

.report-header .close-button {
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

.report-header .close-button:hover {
    opacity: 1;
    background-color: rgba(0, 0, 0, 0.05);
}

.report-content {
    flex: 1;
    padding: var(--spacing-large);
    max-width: 1200px;
    margin: 0 auto;
    width: 100%;
}

.report-section {
    margin-bottom: var(--spacing-xlarge);
    padding: var(--spacing-medium);
    border: 1px solid var(--separator-color);
    border-radius: var(--border-radius-medium);
    background-color: var(--page-background-color);
}

.report-section h3 {
    margin-top: 0;
    font-size: var(--section-font-size);
    color: var(--page-foreground-color);
    border-bottom: 1px solid var(--separator-color);
    padding-bottom: var(--spacing-small);
}

.section-summary {
    display: flex;
    gap: var(--spacing-medium);
    margin-bottom: var(--spacing-medium);
    padding: var(--spacing-small);
    background-color: rgba(0, 0, 0, 0.02);
    border-radius: var(--border-radius-small);
}

.section-summary .passed {
    color: var(--success-color-dark);
    font-weight: 500;
}

.section-summary .failed {
    color: var(--bug-color-dark);
    font-weight: 500;
}

.section-details {
    max-height: 400px;
    overflow-y: auto;
}

.check-item {
    padding: var(--spacing-small);
    border-bottom: 1px solid var(--separator-color);
    margin-bottom: var(--spacing-small);
    border-radius: var(--border-radius-small);
}

.check-item:last-child {
    border-bottom: none;
    margin-bottom: 0;
}

.check-item.passed {
    border-left: 4px solid var(--success-color-dark);
    background-color: rgba(76, 175, 80, 0.05);
}

.check-item.failed {
    border-left: 4px solid var(--bug-color-dark);
    background-color: rgba(244, 67, 54, 0.05);
}

.check-label {
    font-weight: 500;
    margin-bottom: var(--spacing-tiny);
    color: var(--page-foreground-color);
}

.check-description {
    font-size: var(--page-font-size);
    margin-bottom: var(--spacing-tiny);
    color: var(--page-secondary-foreground-color);
}

.check-suggestion {
    font-size: var(--page-font-size);
    color: var(--warning-color-dark);
    font-style: italic;
}

/* Responsive design */
@media screen and (max-width: 767px) {
    .doxygen-awesome-accessibility-report {
        padding: 0;
    }
    
    .report-header {
        padding: var(--spacing-small);
    }
    
    .report-content {
        padding: var(--spacing-small);
    }
    
    .report-section {
        padding: var(--spacing-small);
    }
}
`
document.head.appendChild(style)