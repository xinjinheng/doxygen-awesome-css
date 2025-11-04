// SPDX-License-Identifier: MIT
/**

Doxygen Awesome
https://github.com/jothepro/doxygen-awesome-css

Copyright (c) 2023 - 2025 jothepro

*/

class DoxygenAwesomeDynamicToc {
    static userBehaviorStorageKey = "doxygen-awesome-user-behavior"
    static minVisitCount = 3 // Minimum number of visits to consider an item as high frequency
    static decayFactor = 0.9 // Decay factor for visit counts over time
    static maxAgeDays = 7 // Maximum age of behavior data to consider

    static init() {
        window.addEventListener("load", () => {
            // Initialize user behavior tracking
            DoxygenAwesomeDynamicToc.initBehaviorTracking()
            
            // Update TOC based on user behavior
            DoxygenAwesomeDynamicToc.updateTocPriority()
            
            // Add event listeners for user interactions
            DoxygenAwesomeDynamicToc.addEventListeners()
        })
    }

    static initBehaviorTracking() {
        // Load existing user behavior data or initialize new data
        const behaviorData = DoxygenAwesomeDynamicToc.loadBehaviorData()
        
        // Update TOC item visit counts
        const currentPage = window.location.pathname
        const currentHash = window.location.hash
        
        if(currentHash) {
            // Update visit count for the current section
            DoxygenAwesomeDynamicToc.updateVisitCount(currentPage, currentHash)
        }
        
        // Decay old visit counts
        DoxygenAwesomeDynamicToc.decayVisitCounts()
        
        // Save updated behavior data
        DoxygenAwesomeDynamicToc.saveBehaviorData(behaviorData)
    }

    static loadBehaviorData() {
        const behaviorData = localStorage.getItem(DoxygenAwesomeDynamicToc.userBehaviorStorageKey)
        return behaviorData ? JSON.parse(behaviorData) : {
            pages: {},
            lastUpdate: new Date().toISOString()
        }
    }

    static saveBehaviorData(behaviorData) {
        behaviorData.lastUpdate = new Date().toISOString()
        localStorage.setItem(DoxygenAwesomeDynamicToc.userBehaviorStorageKey, JSON.stringify(behaviorData))
    }

    static updateVisitCount(page, section) {
        const behaviorData = DoxygenAwesomeDynamicToc.loadBehaviorData()
        
        if(!behaviorData.pages[page]) {
            behaviorData.pages[page] = {}
        }
        
        if(!behaviorData.pages[page][section]) {
            behaviorData.pages[page][section] = {
                visitCount: 0,
                lastVisit: new Date().toISOString()
            }
        }
        
        behaviorData.pages[page][section].visitCount++
        behaviorData.pages[page][section].lastVisit = new Date().toISOString()
        
        DoxygenAwesomeDynamicToc.saveBehaviorData(behaviorData)
    }

    static decayVisitCounts() {
        const behaviorData = DoxygenAwesomeDynamicToc.loadBehaviorData()
        const now = new Date()
        
        for(const page in behaviorData.pages) {
            for(const section in behaviorData.pages[page]) {
                const sectionData = behaviorData.pages[page][section]
                const lastVisit = new Date(sectionData.lastVisit)
                const daysSinceLastVisit = (now - lastVisit) / (1000 * 60 * 60 * 24)
                
                // Decay visit count based on time since last visit
                if(daysSinceLastVisit > 0) {
                    sectionData.visitCount *= Math.pow(DoxygenAwesomeDynamicToc.decayFactor, daysSinceLastVisit)
                    
                    // Remove sections that haven't been visited in a long time
                    if(daysSinceLastVisit > DoxygenAwesomeDynamicToc.maxAgeDays || sectionData.visitCount < 1) {
                        delete behaviorData.pages[page][section]
                    }
                }
            }
            
            // Remove pages with no sections
            if(Object.keys(behaviorData.pages[page]).length === 0) {
                delete behaviorData.pages[page]
            }
        }
        
        DoxygenAwesomeDynamicToc.saveBehaviorData(behaviorData)
    }

    static updateTocPriority() {
        const behaviorData = DoxygenAwesomeDynamicToc.loadBehaviorData()
        const currentPage = window.location.pathname
        const tocItems = document.querySelectorAll(".contents > .toc > ul a")
        
        if(!behaviorData.pages[currentPage]) return
        
        // Calculate maximum visit count for normalization
        let maxVisitCount = 1
        for(const section in behaviorData.pages[currentPage]) {
            maxVisitCount = Math.max(maxVisitCount, behaviorData.pages[currentPage][section].visitCount)
        }
        
        // Update TOC items based on visit count
        tocItems.forEach(item => {
            const href = item.getAttribute("href")
            if(behaviorData.pages[currentPage][href]) {
                const visitCount = behaviorData.pages[currentPage][href].visitCount
                const priority = visitCount / maxVisitCount
                
                // Adjust font size based on priority
                const baseFontSize = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--toc-font-size'))
                const fontSize = baseFontSize + (baseFontSize * 0.2 * priority)
                item.style.fontSize = `${fontSize}px`
                
                // Adjust font weight based on priority
                const fontWeight = 400 + (200 * priority)
                item.style.fontWeight = `${fontWeight}`
                
                // Add highlight to high priority items
                if(visitCount >= DoxygenAwesomeDynamicToc.minVisitCount) {
                    item.classList.add("high-priority")
                }
            }
        })
    }

    static addEventListeners() {
        // Track section visits when user clicks on TOC items
        const tocItems = document.querySelectorAll(".contents > .toc > ul a")
        tocItems.forEach(item => {
            item.addEventListener("click", (event) => {
                const href = event.currentTarget.getAttribute("href")
                DoxygenAwesomeDynamicToc.updateVisitCount(window.location.pathname, href)
            })
        })
        
        // Track section visits when user scrolls to a section
        document.getElementById("doc-content")?.addEventListener("scroll", DoxygenAwesomeDynamicToc.throttle(() => {
            const headers = document.querySelectorAll(".contents h1, .contents h2, .contents h3, .contents h4, .contents h5, .contents h6")
            const scrollTop = document.getElementById("doc-content").scrollTop
            
            // Find the currently visible header
            let currentHeader = null
            for(let i = headers.length - 1; i >= 0; i--) {
                const header = headers[i]
                const headerTop = header.offsetTop
                if(headerTop <= scrollTop + 50) {
                    currentHeader = header
                    break
                }
            }
            
            if(currentHeader) {
                const href = `#${currentHeader.id}`
                DoxygenAwesomeDynamicToc.updateVisitCount(window.location.pathname, href)
            }
        }, 500))
        
        // Adjust content width based on screen size and user preference
        window.addEventListener("resize", DoxygenAwesomeDynamicToc.throttle(() => {
            DoxygenAwesomeDynamicToc.adjustContentWidth()
        }, 200))
        
        // Initial content width adjustment
        DoxygenAwesomeDynamicToc.adjustContentWidth()
    }

    static adjustContentWidth() {
        const docContent = document.getElementById("doc-content")
        if(!docContent) return
        
        const screenWidth = window.innerWidth
        const contentMaxWidth = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--content-maxwidth'))
        
        // For small screens, use full width
        if(screenWidth < 768) {
            docContent.style.maxWidth = "100%"
            return
        }
        
        // For larger screens, adjust based on user preference
        const behaviorData = DoxygenAwesomeDynamicToc.loadBehaviorData()
        const currentPage = window.location.pathname
        
        // Calculate average visit count for sections on this page
        let totalVisitCount = 0
        let sectionCount = 0
        
        if(behaviorData.pages[currentPage]) {
            for(const section in behaviorData.pages[currentPage]) {
                totalVisitCount += behaviorData.pages[currentPage][section].visitCount
                sectionCount++
            }
        }
        
        const averageVisitCount = sectionCount > 0 ? totalVisitCount / sectionCount : 0
        
        // If user visits many sections, widen the content area to show more information
        if(averageVisitCount > 2) {
            const newMaxWidth = contentMaxWidth + (contentMaxWidth * 0.2)
            docContent.style.maxWidth = `${newMaxWidth}px`
        } else {
            docContent.style.maxWidth = `${contentMaxWidth}px`
        }
    }

    static throttle(func, delay) {
        let lastCall = 0;
        return function (...args) {
            const now = new Date().getTime();
            if (now - lastCall < delay) {
                return;
            }
            lastCall = now;
            return setTimeout(() => {func(...args)}, delay);
        };
    }
}

// Add CSS for high priority TOC items
const style = document.createElement('style')
style.textContent = `
.toc a.high-priority {
    color: var(--primary-color);
    transition: all 0.3s ease-in-out;
}

.toc a.high-priority:hover {
    color: var(--primary-dark-color);
    text-decoration: underline;
}
`
document.head.appendChild(style)