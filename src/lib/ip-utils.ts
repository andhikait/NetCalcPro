export interface NetworkInfo {
  ip: string;
  cidr: number;
  subnetMask: string;
  networkAddress: string;
  broadcastAddress: string;
  firstUsableHost: string;
  lastUsableHost: string;
  totalHosts: number;
  usableHosts: number;
  ipClass: string;
  binaryIp: string;
  binaryMask: string;
  isValid: boolean;
}

export const isIPV4 = (ip: string): boolean => {
  const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
  return ipv4Regex.test(ip);
};

export const ipToLong = (ip: string): number => {
  if (!isIPV4(ip)) return 0;
  return ip.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet, 10), 0) >>> 0;
};

export const longToIp = (long: number): string => {
  return [
    (long >>> 24) & 255,
    (long >>> 16) & 255,
    (long >>> 8) & 255,
    long & 255
  ].join('.');
};

export const cidrToMask = (cidr: number): string => {
  if (cidr < 0 || cidr > 32) return "0.0.0.0";
  const mask = (0xFFFFFFFF << (32 - cidr)) >>> 0;
  return longToIp(mask);
};

const getIpClass = (ip: string): string => {
  if (!isIPV4(ip)) return 'Invalid';
  const firstOctet = parseInt(ip.split('.')[0], 10);
  if (firstOctet >= 1 && firstOctet <= 126) return 'A';
  if (firstOctet === 127) return 'A (Loopback)';
  if (firstOctet >= 128 && firstOctet <= 191) return 'B';
  if (firstOctet >= 192 && firstOctet <= 223) return 'C';
  if (firstOctet >= 224 && firstOctet <= 239) return 'D (Multicast)';
  if (firstOctet >= 240 && firstOctet <= 255) return 'E (Experimental)';
  return 'Unknown';
};

const toBinary = (ip: string): string => {
    if (!isIPV4(ip)) return "....";
    return ip.split('.').map(octet => parseInt(octet, 10).toString(2).padStart(8, '0')).join('.');
}


export const calculateSubnet = (ip: string, cidr: number): NetworkInfo => {
    const isValid = isIPV4(ip) && cidr >= 0 && cidr <= 32;

    if (!isValid) {
        return {
            ip, cidr, subnetMask: 'Invalid Input', networkAddress: 'Invalid Input', broadcastAddress: 'Invalid Input',
            firstUsableHost: 'Invalid Input', lastUsableHost: 'Invalid Input', totalHosts: 0, usableHosts: 0,
            ipClass: 'Invalid', binaryIp: '....', binaryMask: '....', isValid: false
        };
    }

    const ipLong = ipToLong(ip);
    const maskLong = (0xFFFFFFFF << (32 - cidr)) >>> 0;
    
    const networkAddressLong = (ipLong & maskLong) >>> 0;
    const broadcastAddressLong = (networkAddressLong | ~maskLong) >>> 0;
    
    const totalHosts = Math.pow(2, 32 - cidr);
    const usableHosts = cidr > 30 ? 0 : totalHosts - 2;

    const firstUsableHostLong = cidr > 30 ? 0 : networkAddressLong + 1;
    const lastUsableHostLong = cidr > 30 ? 0 : broadcastAddressLong - 1;

    return {
        ip,
        cidr,
        subnetMask: longToIp(maskLong),
        networkAddress: longToIp(networkAddressLong),
        broadcastAddress: longToIp(broadcastAddressLong),
        firstUsableHost: cidr > 30 ? 'N/A' : longToIp(firstUsableHostLong),
        lastUsableHost: cidr > 30 ? 'N/A' : longToIp(lastUsableHostLong),
        totalHosts: totalHosts,
        usableHosts: usableHosts < 0 ? 0 : usableHosts,
        ipClass: getIpClass(ip),
        binaryIp: toBinary(ip),
        binaryMask: toBinary(longToIp(maskLong)),
        isValid: true
    };
};
