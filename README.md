{
  "log": {},
  "inbounds": [
      {
        "listen": "127.0.0.1",
        "port": 59031,
        "protocol": "socks",
        "tag": "socks",
        "settings": {
          "auth": "noauth",
          "userLevel": 8,
          "udp": true
        },
        "sniffing": {
          "enabled": true,
          "destOverride": [
            "tls",
            "http",
            "quic"
          ],
          "domainsExcluded": [
            "courier.push.apple.com"
          ]
        }
      },
      {
        "listen": "127.0.0.1",
        "port": 1087,
        "protocol": "socks",
        "tag": "directSocks",
        "settings": {
          "udp": true,
          "userLevel": 8,
          "auth": "noauth"
        }
      },
      {
        "listen": "[::1]",
        "port": 59032,
        "protocol": "dokodemo-door",
        "tag": "api",
        "settings": {
          "address": "[::1]"
        }
      }
    ],
  "outbounds": [
      {
        "protocol": "shadowsocks",
        "tag": "proxy",
        "settings": {
          "servers": [
            {
              "email": "",
              "level": 8,
              "password": "T5IXYCbb7jVb5SOoypGm8A",
              "method": "chacha20-ietf-poly1305",
              "ota": false,
              "address": "n445.skynet25.com",
              "port": 20051
            }
          ]
        },
        "streamSettings": {
          "tcpSettings": {
            "header": {
              "type": "none"
            }
          },
          "network": "tcp"
        }
      },
      {
        "streamSettings": {
          "sockopt": {
            "tcpNoDelay": true
          }
        },
        "settings": {
          "userLevel": 8,
          "fragment": {
            "interval": "10-100",
            "packets": "tlshello",
            "length": "80-250"
          }
        },
        "tag": "fragment",
        "protocol": "freedom"
      }
    ],
  "api": {
      "tag": "api",
      "services": [
        "StatsService"
      ]
    },
  "dns": {
      "disableCache": true,
      "hosts": {
        "common.dot.dns.yandex.net": [
          "77.88.8.8",
          "77.88.8.1",
          "2a02:6b8::feed:0ff",
          "2a02:6b8:0:1::feed:0ff"
        ],
        "one.one.one.one": [
          "1.1.1.1",
          "1.0.0.1",
          "2606:4700:4700::1111",
          "2606:4700:4700::1001"
        ],
        "dns.google": [
          "8.8.8.8",
          "8.8.4.4",
          "2001:4860:4860::8888",
          "2001:4860:4860::8844"
        ],
        "dns.alidns.com": [
          "223.5.5.5",
          "223.6.6.6",
          "2400:3200::1",
          "2400:3200:baba::1"
        ],
        "cloudflare-dns.com": [
          "104.16.248.249",
          "104.16.249.249",
          "2606:4700::6810:f8f9",
          "2606:4700::6810:f9f9"
        ],
        "dns.cloudflare.com": [
          "104.16.132.229",
          "104.16.133.229",
          "2606:4700::6810:84e5",
          "2606:4700::6810:85e5"
        ],
        "dot.pub": [
          "1.12.12.12",
          "120.53.53.53"
        ],
        "dns.quad9.net": [
          "9.9.9.9",
          "149.112.112.112",
          "2620:fe::fe",
          "2620:fe::9"
        ]
      },
      "disableFallback": true,
      "disableFallbackIfMatch": true,
      "servers": [
        {
          "address": "8.8.8.8",
          "skipFallback": false
        }
      ],
      "tag": "dnsQuery",
      "queryStrategy": "UseIP"
    },
  "stats": {},
  "routing": {
        "rules": [
          {
            "outboundTag": "api",
            "type": "field",
            "inboundTag": [
              "api"
            ]
          },
          {
            "outboundTag": "proxy",
            "type": "field",
            "inboundTag": [
              "dnsQuery"
            ]
          },
          {
            "outboundTag": "direct",
            "type": "field",
            "inboundTag": [
              "directSocks"
            ]
          }
        ],
        "balancers": [],
        "domainStrategy": "AsIs"
      },
  "policy": {
        "levels": {
          "8": {
            "connIdle": 30,
            "handshake": 4,
            "statsUserDownlink": false,
            "downlinkOnly": 1,
            "statsUserUplink": false,
            "uplinkOnly": 1,
            "bufferSize": 0
          }
        },
        "system": {
          "statsInboundUplink": true,
          "statsOutboundDownlink": true,
          "statsInboundDownlink": true,
          "statsOutboundUplink": true
        }
      },
  "transport": {}
}