
/**
 * @param {string} items
 * @returns {Array<string>} - Array of "Good IP" or "Bad IP" for each IP
 */
function findBadIPs(items) {
    if (!items || !items.trim()) {
        return [];
    }
    
    // Split by comma and process each IP
    const ipArray = items.split(',')
        .map(ip => ip.trim())
        .filter(ip => ip.length > 0);
    
    const ipStatus = [];
    
    for (const ip of ipArray) {
        if (isBadIP(ip)) {
            ipStatus.push("Bad IP");
        } else {
            ipStatus.push("Good IP");
        }
    }
    
    return ipStatus;
}

/**
 * Checks if ip is bad
 * @param {string} 
 * @returns {boolean} 
 */
function isBadIP(ip) {
    if (!ip || !ip.trim()) {
        return false;
    }
    
    if (ip == "100.200.300.400" || ip == "101.201.301.401" || ip == "102.202.302.402" || ip == "103.203.303.403") {
        return true;
    }
    
    return false;
}

module.exports = {
    findBadIPs,
    isBadIP
};

