/**
 * Early Works: pulled from the public Krop portfolio https://www.krop.com/hannmwamba/
 * Sections, titles and captions are Krop's own. Krop shows no years, so none are shown here.
 * Source manifest: /workspace/dglxss-early-works/source/manifest.json
 */
export type EarlyImage = {
  src: string;
  width: number;
  height: number;
  /** Krop caption, whitespace-normalised. Empty when Krop shows none. */
  title: string;
  /** Second caption line from Krop, e.g. "Album Packaging". */
  note: string;
  blur: string;
};

export type EarlySection = {
  id: string;
  /** Krop image-set title, verbatim. */
  title: string;
  images: EarlyImage[];
};

export const EARLY_SOURCE_URL = "https://www.krop.com/hannmwamba/";

export const EARLY_SECTIONS: EarlySection[] = [
  {
    "id": "automotive",
    "title": "Automotive",
    "images": [
      {
        "src": "/early-works/automotive-01.webp",
        "width": 1576,
        "height": 1200,
        "title": "Southeast Toyota",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADQAQCdASoMAAkAAsBMJZwAAmhXu4XCAAD+2HWI2+MDA2k/ay2H1Dn5UdI7oLlZMPQpg20BN1sXM/LacK6BNo663O0JQHiDwAA="
      },
      {
        "src": "/early-works/automotive-02.webp",
        "width": 1700,
        "height": 1133,
        "title": "Southeast Toyota",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAADQAQCdASoMAAgAAsBMJZwAAudnaJTIAAD82XGr7C/6vKWqR5iO125l1lMKkcoNhD3zgipFoDLvwUAA"
      },
      {
        "src": "/early-works/automotive-03.webp",
        "width": 1700,
        "height": 1133,
        "title": "Southeast Toyota",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADQAQCdASoMAAgAAsBMJZwC7AEQBvtKAAD2iXxsLTtHzc93CfHipf6vm2EkKXweif6idDnkVd2elvOVIPGouKM84awAAA=="
      },
      {
        "src": "/early-works/automotive-04.webp",
        "width": 1638,
        "height": 1200,
        "title": "Southeast Toyota",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADwAQCdASoMAAkAAsBMJZwAAl0GRw+2AwAA/vg61dq/nV19gJkwNeL0VKcBQQB2/PitmagHYy3gxBvYAAA="
      },
      {
        "src": "/early-works/automotive-05.webp",
        "width": 1700,
        "height": 1091,
        "title": "Southeast Toyota",
        "note": "",
        "blur": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADwAQCdASoMAAgAAsBMJagCdGuAAj6GLIAA/uF8O9rD7q5ee0H0QxeV5UdhXA3zdsX8DspyXPtTmm6XQLIb31vg0xOul2VJPcYxadSBTIdKAQAA"
      },
      {
        "src": "/early-works/automotive-06.webp",
        "width": 1700,
        "height": 1133,
        "title": "Southeast Toyota",
        "note": "",
        "blur": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADQAQCdASoMAAgAAsBMJaQAAlzppYivgAD+8IeHRkGPnzcAWUMuUmWIO1w20E1dD1yUP7JTXXdzAXrpg3Yik73wAAA="
      },
      {
        "src": "/early-works/automotive-07.webp",
        "width": 1700,
        "height": 1133,
        "title": "Southeast Toyota",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADwAQCdASoMAAgAAsBMJZwAAvnN7LXS9FgA/mFi88Agc5bl1UA4za99m5izDCAfeZYI+Ua0evfTtuzFE2NJy3PvFwAAAA=="
      },
      {
        "src": "/early-works/automotive-08.webp",
        "width": 1700,
        "height": 1133,
        "title": "Southeast Toyota",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADQAQCdASoMAAgAAsBMJZQAApGQjL13gAD+m7Jbl7suO+Qq74QxVGSy/DiKe3vSleLl6ZOqRHyeNVOtQcYeoTIf8uNxVOlmAAA="
      },
      {
        "src": "/early-works/automotive-09.webp",
        "width": 1700,
        "height": 1138,
        "title": "Southeast Toyota",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADwAQCdASoMAAgAAsBMJZwAAxPAuKJzTwAA/uDb3Sz0DyyFfXsHYDqOyz++qa+zufhCZylSWISfMuH57jgBN+zeYiNyow4Xk7IAAA=="
      },
      {
        "src": "/early-works/automotive-10.webp",
        "width": 1700,
        "height": 1135,
        "title": "Southeast Toyota",
        "note": "",
        "blur": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADQAQCdASoMAAgAAsBMJQBOgBuCzNfSAAD++DBIZwruBekamWaehGLE71rJPMFROVMLfxOLrQmoBVL1FsI1WJyIAAA="
      },
      {
        "src": "/early-works/automotive-11.webp",
        "width": 1700,
        "height": 1163,
        "title": "Southeast Toyota",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADwAQCdASoMAAgAAsBMJbACdADbqzOATAAA/so+ktF8Irhxxa5jZIyL/Q+nEmWoH6ODyEj16wV/Yb9xpdfKkIZv0OBYpImKFTEFkfHLsXuAAA=="
      },
      {
        "src": "/early-works/automotive-12.webp",
        "width": 1700,
        "height": 1133,
        "title": "Southeast Toyota",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADwAQCdASoMAAgAAsBMJZwAAuyR3qpPngAA/t4awZKGfuApX9gApVjIfti9CU61UhUkbZm9HaY6WD4VfzshOmu5YrYAAA=="
      },
      {
        "src": "/early-works/automotive-13.webp",
        "width": 1700,
        "height": 1133,
        "title": "Southeast Toyota",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADQAQCdASoMAAgAAsBMJaQAAsaTendWUAD+hBjtQYz0HHdoi3oab0wif6MeK/gr86bm6lCYB8mLAraZVaAAAA=="
      },
      {
        "src": "/early-works/automotive-14.webp",
        "width": 1700,
        "height": 1133,
        "title": "Lexus USA",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAACwAQCdASoMAAgAAsBMJYwC7ADYC6gAAP7dMXRuUTiVwcx7Y0d6Pv2NCKi4BHS4mAVC+GE8+JFH02qA2cE9MXnL/zxqeCIixowAAA=="
      },
      {
        "src": "/early-works/automotive-15.webp",
        "width": 1700,
        "height": 1133,
        "title": "Lexus USA",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAADQAQCdASoMAAgAAsBMJQBOgCHgYqZ/kAD+98c0loBftuLBPfY4/iQXpeQK7JEDo8v5FJ+81ShPU6iHyveS5AAA"
      },
      {
        "src": "/early-works/automotive-16.webp",
        "width": 1700,
        "height": 1133,
        "title": "Lexus USA",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAADwAQCdASoMAAgAAsBMJYwCdAYplZuDcQAA/u9jqgsSHnmYSfal+f94LkG3DNJCjGeJWc6I9w5th09MC9MWXnY9wcMiyAAA"
      },
      {
        "src": "/early-works/automotive-17.webp",
        "width": 1700,
        "height": 1630,
        "title": "Lexus USA",
        "note": "",
        "blur": "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAAAQAgCdASoMAAwAAsBMJZQCdAYsPahTi/QAAMyH3LKt061NNrBP+FGqft2iCalTWVPtayakcm48xdmDgd1j4cHkn13QyfdLUHH7xdfBdXP9EkBX1xB0WfOYcAA="
      },
      {
        "src": "/early-works/automotive-18.webp",
        "width": 1700,
        "height": 1133,
        "title": "Lexus USA",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADQAQCdASoMAAgAAsBMJYwC7ACRpfPsAAD9tmBwN95TVjKuTq8ZE2vXf1ZcI49b24o5p2ooK2RZvMZNupoDzKd0XAAAAA=="
      },
      {
        "src": "/early-works/automotive-19.webp",
        "width": 1700,
        "height": 1133,
        "title": "Lexus USA",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADwAQCdASoMAAgAAsBMJZQCdADdcLnrY4AA/vG5tAVWozlPlmDCVnXsqBAlwdKTNizXuLHjTee3CQQdSe0DQIC4cyy5sA6SadEVAAAA"
      },
      {
        "src": "/early-works/automotive-20.webp",
        "width": 1700,
        "height": 1133,
        "title": "Lexus USA",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAACwAQCdASoMAAgAAsBMJZQC7ADW0nIAAP757AYXfKPAgUvtte2IlAbFaaOn8hvnitq45tXkFrreYl5eL4AAAA=="
      },
      {
        "src": "/early-works/automotive-21.webp",
        "width": 1700,
        "height": 1133,
        "title": "Lexus USA",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADwAQCdASoMAAgAAsBMJYwCdAEDe1sA5ygA/vfc2Cve5NJ9ZGjWr6747hhi4xEYbh18ng/8iUWfr7132tNWR4yQ3/+YJ2B4/kfiiEsqU7LwAA=="
      },
      {
        "src": "/early-works/automotive-22.webp",
        "width": 1700,
        "height": 1133,
        "title": "Lexus USA",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADwAQCdASoMAAgAAsBMJQBOgB6JVXChaAAA/vOslVUL/ePeqAugSUmIi8dTcgAEuNJtFM0GW20PYaL4fAA="
      },
      {
        "src": "/early-works/automotive-23.webp",
        "width": 1700,
        "height": 1133,
        "title": "Lexus USA",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAACwAQCdASoMAAgAAsBMJYwC7ADbVE/oAP73nWOcAo5CdJ9g02R6G10iqiri3vInlAD2LywdlsAAAA=="
      }
    ]
  },
  {
    "id": "cgi-product",
    "title": "CGI | Product",
    "images": [
      {
        "src": "/early-works/cgi-product-01.webp",
        "width": 848,
        "height": 1400,
        "title": "Corkcicle",
        "note": "",
        "blur": "data:image/webp;base64,UklGRjYAAABXRUJQVlA4ICoAAACwAQCdASoHAAwAAsBMJaQAAp1VHEoAAP76m/r1fisNN3o8kjWWs4nCAAA="
      },
      {
        "src": "/early-works/cgi-product-02.webp",
        "width": 785,
        "height": 1263,
        "title": "Corkcicle",
        "note": "",
        "blur": "data:image/webp;base64,UklGRjQAAABXRUJQVlA4ICgAAACwAQCdASoHAAwAAsBMJaQAAp1TZtkIAP76n8bvlL3W0eCrj4wAAAAA"
      },
      {
        "src": "/early-works/cgi-product-03.webp",
        "width": 1322,
        "height": 1800,
        "title": "Faraday Future",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADQAQCdASoJAAwAAsBMJZwAApyUCzsbMADynkHB9BUHbZgy3cnRzeA6bbKGhCU+wKu0H3XizE5tfB7AAAA="
      },
      {
        "src": "/early-works/cgi-product-04.webp",
        "width": 778,
        "height": 1500,
        "title": "Corkcicle",
        "note": "",
        "blur": "data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAACwAQCdASoGAAwAAsBMJaQAAp1c2ShQAP72faRjujkPYIaiv8bCim1PeAAAAA=="
      },
      {
        "src": "/early-works/cgi-product-05.webp",
        "width": 1510,
        "height": 1800,
        "title": "Lexus USA",
        "note": "",
        "blur": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADwAQCdASoKAAwAAsBMJZQCdAELQqEOgIAA/uGr3RuN59+zq6C4hbay2HkF/Yfd0xi/HzDmssgHSupz/MD174SsH/oKSHw3vl5fsK7UcVanFAAA"
      },
      {
        "src": "/early-works/cgi-product-06.webp",
        "width": 1700,
        "height": 1202,
        "title": "Lexus USA",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADQAQCdASoMAAkAAsBMJZwAAxYUIewxUAD+8nOR7zfCLQZX4+1pwCyGuRyr7urL2dRExleY5Z7xRt9eQGPOyebY5ps1RrrAAAA="
      },
      {
        "src": "/early-works/cgi-product-07.webp",
        "width": 1700,
        "height": 1133,
        "title": "Platinum Motorsport",
        "note": "",
        "blur": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADwAQCdASoMAAgAAsBMJZQCdAEUpKURmkAA/uI8fAiMB9xa7YZ2AX32RAK/cMm53tjyNLjGP3bjKyP+Iscfh5+zwAA="
      },
      {
        "src": "/early-works/cgi-product-08.webp",
        "width": 1700,
        "height": 1133,
        "title": "Platinum Motorsport",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoMAAgAAsBMJZQAAp2ODj2cAAD+82EFCeXr03PbI7cm3YPDoKzpwkcytUWEZeSU3IqkBbpkss3yWaujQImuOYArFgQAAA=="
      },
      {
        "src": "/early-works/cgi-product-09.webp",
        "width": 850,
        "height": 526,
        "title": "Distortion Winch Co.",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADwAQCdASoMAAcAAsBMJaQAAxf7YQZKZoAA/vX8mFEZvgHbxhUC4ILc19/9K/7u08VpJ9AGcOAAAA=="
      },
      {
        "src": "/early-works/cgi-product-10.webp",
        "width": 1700,
        "height": 1017,
        "title": "Distortion Winch Co.",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADwAQCdASoMAAcAAsBMJZQCdAEQ/c+lCQAA/vLkHz3sssbDOLZ9aIPEFLRqnslLxBZuz4LK4zjAczcAAAA="
      },
      {
        "src": "/early-works/cgi-product-11.webp",
        "width": 540,
        "height": 777,
        "title": "Wynatte",
        "note": "",
        "blur": "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACwAQCdASoIAAwAAsBMJaQAApzBLcMgAP76DEcFtvCIBADo1wlQBpqh2ahnmwAA"
      },
      {
        "src": "/early-works/cgi-product-12.webp",
        "width": 850,
        "height": 855,
        "title": "Motts",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADQAQCdASoMAAwAAsBMJQBOgCHhq4BWkAD+89rFUwmoUrMH5zokAGon9vWmdlUeYqPlgpv+uJAAAA=="
      }
    ]
  },
  {
    "id": "music-entertainment",
    "title": "Music | Entertainment",
    "images": [
      {
        "src": "/early-works/music-entertainment-01.webp",
        "width": 800,
        "height": 1200,
        "title": "Janelle Monáe",
        "note": "",
        "blur": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAAAwAgCdASoIAAwAAsBMJZQC7AYplvs6/LL3AAD+991AqNc3xUMQAC6Emsb9YoUvq27o6UrlXTxnEFxx4ofE2PwAAAA="
      },
      {
        "src": "/early-works/music-entertainment-02.webp",
        "width": 850,
        "height": 567,
        "title": "Janelle Monáe",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADwAQCdASoMAAgAAsBMJYwCw7ELV0rrTmAA/vG+tUXdgFNwXqFNRo+fPOaguxeEiDhFpMPVJIg9AeBkt0SjGSAICs4GF2nQAAA="
      },
      {
        "src": "/early-works/music-entertainment-03.webp",
        "width": 850,
        "height": 567,
        "title": "Janelle Monáe",
        "note": "",
        "blur": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAADQAQCdASoMAAgAAsBMJQBOgB08G7FegAD+rftltO+cyh/thXFODU/hLk/CcvHV0PGvXq3bSZjlD6wH61q+mbU8oEMh5rYdhd61U29AAAA="
      },
      {
        "src": "/early-works/music-entertainment-04.webp",
        "width": 803,
        "height": 1200,
        "title": "Wiz Khalifa",
        "note": "",
        "blur": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADwAQCdASoIAAwAAsBMJQBOgCB/sYwQVyAA/th+uIDu3Hm5ifyz5iF3A1FqD6sq/aCeUPt5ltbPXU2WsACaYZ7GMx1JUYPqNjvE/eCBqZYkAAAA"
      },
      {
        "src": "/early-works/music-entertainment-05.webp",
        "width": 800,
        "height": 1200,
        "title": "Wiz Khalifa",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADQAQCdASoIAAwAAsBMJZQC7AEDfVwhgAD++as7gmy9498FJeZbbtZdBxdeSfdPD4Cj0RaJbZgJtYk3i2CQwIuql3/0qCJwAAA="
      },
      {
        "src": "/early-works/music-entertainment-06.webp",
        "width": 800,
        "height": 1200,
        "title": "B.o.B",
        "note": "Album Packaging",
        "blur": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAAAQAgCdASoIAAwAAsBMJYwC7AEfbk14x+pAAP70Fz9Vsw4c0R3n/shl3UUJ8fHb69mhfDz9xjvjRrHQa4J6/pIULRJiWlrq87o8uwze+r+VQbiAAAA="
      },
      {
        "src": "/early-works/music-entertainment-07.webp",
        "width": 850,
        "height": 567,
        "title": "B.o.B",
        "note": "Album Packaging",
        "blur": "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAACwAQCdASoMAAgAAsBMJQBOgBuZkDAAAP77bmnZ+cYr7mcaWTBheL+IMy420wdHPtZJjnTBvGlAAA=="
      },
      {
        "src": "/early-works/music-entertainment-08.webp",
        "width": 1700,
        "height": 1133,
        "title": "Trevor Jackson",
        "note": "",
        "blur": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAADwAQCdASoMAAgAAsBMJZQCdAEXpI2DDCwA/vCeSbM/l0jsTYeN3ChdhHt8uXonfeWqQFn3jf7SvXIbjaXmV6Q2NUeFvSZ1oEtwvpVQJAA="
      },
      {
        "src": "/early-works/music-entertainment-09.webp",
        "width": 1200,
        "height": 1800,
        "title": "Keri Hilson",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAAAQAgCdASoIAAwAAsBMJZQCw7Ef3UzAYzmAAP7zYw2HKZFzye48igqcREUQYFBPtkfuuQNKSoJUEzgA"
      },
      {
        "src": "/early-works/music-entertainment-10.webp",
        "width": 1200,
        "height": 1800,
        "title": "Trevor Jackson",
        "note": "",
        "blur": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADwAQCdASoIAAwAAsBMJZwC7AD0VzMIlUgA/vsgzdvw99bfa5ujHdwUw14ZaHNME2yMx+jIUfBT6W1Uo9SShM52QAA="
      },
      {
        "src": "/early-works/music-entertainment-11.webp",
        "width": 1700,
        "height": 1133,
        "title": "Keri Hilson",
        "note": "",
        "blur": "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAAAQAgCdASoMAAgAAsBMJZwCdH8AFcqo4foAAP74uNbs+earKgBFJPEbqAAIPAAA"
      },
      {
        "src": "/early-works/music-entertainment-12.webp",
        "width": 1200,
        "height": 1800,
        "title": "August Alsina",
        "note": "Album Packaging",
        "blur": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADwAQCdASoIAAwAAsBMJbACdAEekKJUgAAAzjNkvhPmbwuSEVPEQoIXlGCx2LaHstVVQcRMeeymuc7+ovikPpTyAZ8wd+6KE9ZPv1/Njn0V8dyPC2dGaAAA"
      },
      {
        "src": "/early-works/music-entertainment-13.webp",
        "width": 1200,
        "height": 1800,
        "title": "August Alsina",
        "note": "Album Packaging",
        "blur": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAAAQAgCdASoIAAwAAsBMJYwCdAD0rWcoxz0AAP7qOgpN3rrq+IsayuTNixb2pO/BP0DJKoplxC4meW76LdIo7ZitompXe++p8/QjIaIlSAAAAA=="
      },
      {
        "src": "/early-works/music-entertainment-14.webp",
        "width": 1700,
        "height": 1133,
        "title": "August Alsina",
        "note": "Album Packaging",
        "blur": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADQAQCdASoMAAgAAsBMJYwCdAD8JCSuFAD9U85yhkqYEaWQu7yy8w6Be+b7nXpiBsK1hq3bdhIega99WnHusNFqAAA="
      },
      {
        "src": "/early-works/music-entertainment-15.webp",
        "width": 1700,
        "height": 1133,
        "title": "August Alsina",
        "note": "Album Packaging",
        "blur": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADwAQCdASoMAAgAAsBMJaQAAttY7H6ZZgAA/uFy/BOORKsog72F5GiRcWLVKYmCX5AlyXh4sjvPxzzq56Z30IZwAAA="
      },
      {
        "src": "/early-works/music-entertainment-16.webp",
        "width": 800,
        "height": 1200,
        "title": "Future",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADwAQCdASoIAAwAAsBMJaQAApzvPMbIKAAA/voNmHOdaPVnfJUWkueSRy5C2YryKCHmAMYbV17nu5IAAAA="
      },
      {
        "src": "/early-works/music-entertainment-17.webp",
        "width": 850,
        "height": 567,
        "title": "Future",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAAAwAgCdASoMAAgAAsBMJaQAD45O6/Jgh0KdAAD++xk8bxu5XpeuwiXpx/FFwSfMOnm9yqDqfrmhuoCVV2AVAsqpj2+TDb7oAAA="
      },
      {
        "src": "/early-works/music-entertainment-18.webp",
        "width": 1200,
        "height": 1800,
        "title": "Jacob Latimore",
        "note": "",
        "blur": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAgCdASoIAAwAAsBMJYwCdAYsZ2/gvdOAAP729DEj030g+yLNqCZbwt51sgA/uwogur7uBYyLS+A6il03Me4aAgrRHmy2J5OCf+6DAAA="
      },
      {
        "src": "/early-works/music-entertainment-19.webp",
        "width": 1262,
        "height": 1800,
        "title": "Jacob Latimore",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADwAQCdASoIAAwAAsBMJZwAAsaTaWoM+gAA/vlevN8ieTVFRpbiOqEWi62g8qmnw8d78AHagAA="
      },
      {
        "src": "/early-works/music-entertainment-20.webp",
        "width": 1200,
        "height": 1800,
        "title": "Jacob Latimore",
        "note": "",
        "blur": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAAAQAgCdASoIAAwAAsBMJZQC7BOAA79dxbkYAP7yhuo63e/AyrHVs21hxIrotNab8EJzpwIDOOpPAuLzP/lXF34rpO++zsys1VJjkRwvxLI1AAAA"
      },
      {
        "src": "/early-works/music-entertainment-21.webp",
        "width": 1700,
        "height": 1133,
        "title": "Jacob Latimore",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADQAQCdASoMAAgAAsBMJZQCsADygkCtwAD+o3883n+iMW809njG+cfUrheLxl7KN2iYqU4e3o5HzlXVbosSBpCyYfbeXKYGGm5DAAAA"
      },
      {
        "src": "/early-works/music-entertainment-22.webp",
        "width": 850,
        "height": 567,
        "title": "Yelawolf",
        "note": "Album Packaging",
        "blur": "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAADwAQCdASoMAAgAAsBMJQBOgCBU09XbE2QAzjNQoFiDjX2Ejd0+QwIrRkAsNK/fdKUdujrLgLCIqAAA"
      },
      {
        "src": "/early-works/music-entertainment-23.webp",
        "width": 850,
        "height": 567,
        "title": "Yelawolf",
        "note": "Album Packaging",
        "blur": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAAAQAgCdASoMAAgAAsBMJaQAD5Aw6Blgh8SwAP4HtZyrlTWQuc6TgSRH7LU7PXefmWiNADnLLlR46XzXYJivba+w9NaBIRVv2r3nCsGNgAAAAA=="
      },
      {
        "src": "/early-works/music-entertainment-24.webp",
        "width": 850,
        "height": 567,
        "title": "Yelawolf",
        "note": "Album Packaging",
        "blur": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAACwAQCdASoMAAgAAsBMJaQAAlmUwSwcAP71hC5F0PJlmNaIDYxTEJl0jf/31iLylF119Jqc+CzV8v7gAAA="
      },
      {
        "src": "/early-works/music-entertainment-25.webp",
        "width": 800,
        "height": 1200,
        "title": "Jeezy",
        "note": "",
        "blur": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAADQAQCdASoIAAwAAsBMJZwC06EegI3wAAD+8UItkzYWRGNPyTWVJ8axbpMrZyNLBVBxS1glrevPDefxhPoQz+NWwCvmGBQyQMjp2IOgAAA="
      },
      {
        "src": "/early-works/music-entertainment-26.webp",
        "width": 800,
        "height": 1200,
        "title": "Jeezy",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAADwAQCdASoIAAwAAsBMJaQAAxf/bSGNTAAA/vipjpbvTKrPFz8yWvLEVDsoCHWTXkb74z6ywptSymO6dtUOAAAA"
      },
      {
        "src": "/early-works/music-entertainment-27.webp",
        "width": 850,
        "height": 551,
        "title": "Jeezy",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADQAQCdASoMAAgAAsBMJZQAAxcCPjlPkAD+9UcrCblvX9xhyTLjZ5IP4qxHMwIVgBKfaQKT//hh6vyPFu9TVQL0Vq+emXcpniUKDwAExECAAA=="
      },
      {
        "src": "/early-works/music-entertainment-28.webp",
        "width": 850,
        "height": 567,
        "title": "Jeezy",
        "note": "",
        "blur": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAADQAQCdASoMAAgAAsBMJZwAAqr3duEIAAD+8E18P5VWhov16M4z17oucQ+42t/F01P35mv0fdLRGNrz5Vmihp2a3zZfRpC6msZjRADOAAA="
      },
      {
        "src": "/early-works/music-entertainment-29.webp",
        "width": 800,
        "height": 1200,
        "title": "T.I.",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoIAAwAAsBMJZQCdADyes3mgAD2um+vMriDjF0yQ0ewB/nLdnjdRbsfsOILWn5m9/Nf4ontOOCIjdfeAgkThU+o0MIAAA=="
      },
      {
        "src": "/early-works/music-entertainment-30.webp",
        "width": 850,
        "height": 567,
        "title": "T.I.",
        "note": "",
        "blur": "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAADwAQCdASoMAAgAAsBMJZQCdAELZX3VQQAA/DrqinD5G34PioQEvrAy8LoMA7Z4SyxfNqUn/TCEb3IngctAhLAOsjQ4mgTGUcsaIqhR3FOBWj0hAgAAAA=="
      },
      {
        "src": "/early-works/music-entertainment-31.webp",
        "width": 850,
        "height": 567,
        "title": "T.I.",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADQAQCdASoMAAgAAsBMJaQAAlxZdGzLQADif/uTpuuks3FXGQqx9+bNgOxB0QvBy2ulSWg2xyvuH6IAAAA="
      },
      {
        "src": "/early-works/music-entertainment-32.webp",
        "width": 800,
        "height": 1200,
        "title": "Nas",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAAAQAgCdASoIAAwAAsBMJZQCw7D0YMKu/I54AP7wskOq20CiAzlzrJICQtk3Jm42KO+vbDUKr2KI6F3uNNAFHC0Y1mFjq3eKQAAAAA=="
      },
      {
        "src": "/early-works/music-entertainment-33.webp",
        "width": 800,
        "height": 1200,
        "title": "Nas",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAAAQAgCdASoIAAwAAsBMJaQAAvxWb4c6xrYAAP7y0jpLpBY8t3hBu9tRgPnHnw1brKtJAr2AEkuLLSf3kWTCu3sj+9ggurgUJAAAAA=="
      },
      {
        "src": "/early-works/music-entertainment-34.webp",
        "width": 800,
        "height": 1200,
        "title": "2 Chainz",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAACwAQCdASoIAAwAAsBMJZwAApz8odwAAP75ZY19NPPWSJHLU5JWIKjNqrzoMQq+aYxMjwlzisAAAA=="
      },
      {
        "src": "/early-works/music-entertainment-35.webp",
        "width": 800,
        "height": 1200,
        "title": "2 Chainz",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAADQAQCdASoIAAwAAsBMJaACdAD0iG7goAD+9eCMOGq/zwaRDMIVdkySd4SJlzhbXTfOaod74+VxZ4AA"
      },
      {
        "src": "/early-works/music-entertainment-36.webp",
        "width": 800,
        "height": 1200,
        "title": "Birdman",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAAAQAgCdASoIAAwAAsBMJZwCw7EOzEAMMFzAAP74p7OUhDuVkJMsWHK2Z39uX1VBz7fP7WuM04/HSI+U74XntxH+TSm2DcNFPHQAAA=="
      },
      {
        "src": "/early-works/music-entertainment-37.webp",
        "width": 850,
        "height": 567,
        "title": "Birdman",
        "note": "",
        "blur": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAAAwAgCdASoMAAgAAsBMJYwCdAYqDk0KseiVYAD+9f7mUbPRH/pVbAqVWz5KrnqnPjx2ROkVHounsYgDXgrVo6SVxzubco3hVUIlrbRsfPAqpOOFgAA="
      },
      {
        "src": "/early-works/music-entertainment-38.webp",
        "width": 800,
        "height": 1200,
        "title": "Gucci Mane",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAAAwAgCdASoIAAwAAsBMJZQCdAED/x5oNVqAAAD++KpovoH+oocSIck1+P1UseD7p/e7kzaIIiN6nEVY+kAfBhEDX5wLkc0AAAA="
      },
      {
        "src": "/early-works/music-entertainment-39.webp",
        "width": 800,
        "height": 1200,
        "title": "Snoop",
        "note": "",
        "blur": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAgCdASoIAAwAAsBMJZwCdAYstk0X2RewAP72/vHzmYlf68RGmGQEjJVxEFHh1QQPjYSXtx18NbkdnNgjFjTKQ3eofQJInIPpfyAAAAA="
      },
      {
        "src": "/early-works/music-entertainment-40.webp",
        "width": 800,
        "height": 1200,
        "title": "Snoop",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADQAQCdASoIAAwAAsBMJZQCw7D0Y6li3AD+9v1EVAzXS+vf9bysOtX1Y6U9lCR7rM5hNAw9ZxSs0P7ftKvzfvH7dSY6UqmXhqASqDiXgAAAAA=="
      },
      {
        "src": "/early-works/music-entertainment-41.webp",
        "width": 809,
        "height": 1200,
        "title": "T-Pain",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAABQAgCdASoIAAwAAsBMJYwCw7Ysj2XiAjHHfAQA/oW6AYKjfh6SURTb5VocoPBZKtdiv0i//ADqqvItHueocyQsXr03IZciNAA="
      },
      {
        "src": "/early-works/music-entertainment-42.webp",
        "width": 800,
        "height": 1200,
        "title": "Nelly",
        "note": "",
        "blur": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAgCdASoIAAwAAsBMJYwCdAD0Zj8ByZwAAP7s38Y9bX4ruVXzvccxm2iX+M0LqiV5/cTLm4VlarFjV6B87vRzP3YSSUS/YTmCIc2AAAA="
      },
      {
        "src": "/early-works/music-entertainment-43.webp",
        "width": 850,
        "height": 564,
        "title": "Nelly",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADwAQCdASoMAAgAAsBMJYwCdAEJS2KEZAAA/r4aUiWpmsRan17bquV86p7VUb5EC1mloAQkyBTz/gCsrimnNFXOUoAAAA=="
      },
      {
        "src": "/early-works/music-entertainment-44.webp",
        "width": 800,
        "height": 1200,
        "title": "Ludacris",
        "note": "",
        "blur": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADwAQCdASoIAAwAAsBMJZQC7AD0uZ+VMYAA/vKR5M37AZ6Hi53qzJG9fLbLwU/R+tQZvkwaMbYYCeecfpA0fm96ewbqB68cygfh75DnRM+eJ85wFyR0AAAA"
      },
      {
        "src": "/early-works/music-entertainment-45.webp",
        "width": 850,
        "height": 567,
        "title": "Akon",
        "note": "",
        "blur": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAADQAQCdASoMAAgAAsBMJZQAAp25HWXnMAD+rUDU/IrkHzEjxz10eWgOReMK5AGqPsVhcm5+v2HS5Dm87EPo4z2XLjf9hDG1PL4dXuroAAA="
      },
      {
        "src": "/early-works/music-entertainment-46.webp",
        "width": 1200,
        "height": 1800,
        "title": "Yung Joc",
        "note": "",
        "blur": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAgCdASoIAAwAAsBMJZQAD4luz1ObbQoAAP7wtmz1YW4Mnf42L42mhMb0qO+aej4XbkYHRCo9C4gY7X4fxF1uRLDCMmAjIyPwbCoAAAA="
      },
      {
        "src": "/early-works/music-entertainment-47.webp",
        "width": 1700,
        "height": 1133,
        "title": "Yung Joc",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAADQAQCdASoMAAgAAsBMJZwAAlxGHn8sAAD++qy//8DRdKq+yS+A6KRum/Qrb0YNOxv3f/DJNp23TyXaMvZkYsZK/BR0gzgA"
      },
      {
        "src": "/early-works/music-entertainment-48.webp",
        "width": 1200,
        "height": 1800,
        "title": "Jermaine Dupri",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADQAQCdASoIAAwAAsBMJaQAAsf5PlTAAAD+8pMgXu/mJ5PoPyP9WeRBw43VX388eftEPSgW5uGH6mm4gfTf7CWOhE2S6yi7DV0ywAAA"
      },
      {
        "src": "/early-works/music-entertainment-49.webp",
        "width": 1200,
        "height": 1800,
        "title": "Jermaine Dupri",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADwAQCdASoIAAwAAsBMJaQAAvxWYOr44QAA/th/ATRLiIrcbuvftdT89wm5lAGZ8sWAcKf6vMbiH++DgamkMerSU15YULYYAAA="
      },
      {
        "src": "/early-works/music-entertainment-50.webp",
        "width": 1700,
        "height": 1133,
        "title": "Jagged Edge",
        "note": "Album Packaging",
        "blur": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAACwAQCdASoMAAgAAsBMJaQAAq+J4fxAAP5hb9S2umwx3wW/bUiAHWR/If7y62+r5WJTIpDfs9kdQs/5BN5I1oAQQ/hOvgVxQSLgAA=="
      },
      {
        "src": "/early-works/music-entertainment-51.webp",
        "width": 1700,
        "height": 1133,
        "title": "Jagged Edge",
        "note": "Album Packaging",
        "blur": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADwAQCdASoMAAgAAsBMJaQAAsRCXzxRXsAA/vZ3vJcX10Jkfz6PgU3fuLrFvNaPDqblNN4tHC8FSMGLp85Hjl2MLYvHugmPQA4PAAAA"
      },
      {
        "src": "/early-works/music-entertainment-52.webp",
        "width": 800,
        "height": 1200,
        "title": "Rico Love",
        "note": "",
        "blur": "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAAAQAgCdASoIAAwAAsBMJaACdAYtz2/m17WgAP74P4KTLPKvb68Aummax2Hv/Jf0bdXFYhodpIgAHvXNlEoioo6uyrxamlEmos3QBkgoe0tS/X7rNzboj0o2JnOnzfDoGIAAAA=="
      },
      {
        "src": "/early-works/music-entertainment-53.webp",
        "width": 850,
        "height": 896,
        "title": "Rico Love",
        "note": "",
        "blur": "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAADQAQCdASoLAAwAAsBMJbACdADWO1VHgAD++PLa+Kva8gCdHZu7B4RoKE0AtGTJR8qqOpsXJCCBjdF5ePX2tYVI8TH3+v5LgcCwmimh22QlI67xKF+kYfnU44L/CpgQSTW7f33M7/AjWHgA"
      },
      {
        "src": "/early-works/music-entertainment-54.webp",
        "width": 800,
        "height": 1200,
        "title": "Shad Moss aka Bow Wow",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAAAwAgCdASoIAAwAAsBMJZQCw7YqNyJV5k5t8AD+8bx6sF27Hh/RlAE5ek38fyCup7hCTSLlNl1ti5Bh018dUFornaeLiyXJwnkUY4Do9OgAAA=="
      },
      {
        "src": "/early-works/music-entertainment-55.webp",
        "width": 800,
        "height": 1200,
        "title": "Soulja Boy",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAAAwAgCdASoIAAwAAsBMJZwCsAEegm5XpxEmgAD+9fIKvqCdXvFc+HoZxeywAgHpiAwbJn9+zMFNEKRHvp6kmbQya2tCO6wUqJwAAA=="
      },
      {
        "src": "/early-works/music-entertainment-56.webp",
        "width": 803,
        "height": 1200,
        "title": "Soulja Boy",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADQAQCdASoIAAwAAsBMJZwCdADyegIxwAD+vJjf+aTj9wFFOqAHAT5MdWbGvynuFmsZJ4ufF4mEYAw4d+U5bw7dgRkAAA=="
      },
      {
        "src": "/early-works/music-entertainment-57.webp",
        "width": 850,
        "height": 600,
        "title": "Deep Cotton",
        "note": "",
        "blur": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAADwAQCdASoMAAgAAsBMJZQCdAD7KdT/KAAA+XHYvM44jCyYvjX0p8Ve8RIRJFOQnTjhkOsBKtdDzeoIqcSY4YM4DjbSMK0/SkFv4QD8AAA="
      },
      {
        "src": "/early-works/music-entertainment-58.webp",
        "width": 850,
        "height": 567,
        "title": "Deep Cotton",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAAAQAgCdASoMAAgAAsBMJbACdAEWZdG9Bl4AAP7BKSQuMcbt8jEgZU4hQq/InSccPtJW8bzj/TMHIb8hPcllMqSG2lYizlWnHPz4MR+6JgAAAA=="
      },
      {
        "src": "/early-works/music-entertainment-59.webp",
        "width": 1700,
        "height": 1133,
        "title": "Jimi Cravity",
        "note": "",
        "blur": "data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAACwAQCdASoMAAgAAsBMJZQC7ADdA68AAP738VgvnjFz0GZuGHXcgflTy6Fy8dAuYuEAAA=="
      },
      {
        "src": "/early-works/music-entertainment-60.webp",
        "width": 1200,
        "height": 1800,
        "title": "Jimi Cravity",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAAAQAgCdASoIAAwAAsBMJZQCdAEUo9VCgAwAAP74PshNbPAcXmSceTKXrei5FcUMzcoRjXG3amY+pHReGzwqtnOkrV3lhekmUwAAAA=="
      },
      {
        "src": "/early-works/music-entertainment-61.webp",
        "width": 1200,
        "height": 1800,
        "title": "R. City",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADwAQCdASoIAAwAAsBMJZwAAp1QFPU+yAAA/thyB/d8Kzgo75zdiV8yWtOweryntg4X2TBQ8p3cdt6sAZNU/p+qJ4xzwwaLfprJovgA"
      },
      {
        "src": "/early-works/music-entertainment-62.webp",
        "width": 1200,
        "height": 1800,
        "title": "R. City",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAACwAQCdASoIAAwAAsBMJZwAAppnKjWAAP72e34yjDCFyFp2o/25YTPPbmRPm4T5vXXSiM4Q6cm7jbFvXVG7uYlqShwAAA=="
      },
      {
        "src": "/early-works/music-entertainment-63.webp",
        "width": 1391,
        "height": 1800,
        "title": "R. City",
        "note": "",
        "blur": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAACwAQCdASoJAAwAAsBMJZwAAtz9POt0AP6cLYaW3dtSM/+aFFEa9VZ3INd19RkegNKB7ojyHqvkSmNeBnDiu25hggTLLEtL0VASQk/tUYxNtQgA"
      },
      {
        "src": "/early-works/music-entertainment-64.webp",
        "width": 850,
        "height": 601,
        "title": "Asher Roth",
        "note": "Album Packaging",
        "blur": "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAADwAQCdASoMAAkAAsBMJbACdH8AFBgXmMAA+XrUYBvDsFDEW9JFrwGmzXK+ML50KlwuJDHdQp2yM9YUohZWVkujPw0n3msWVxSDW/cIvl3L6zow7blRfeomNdrBQAAA"
      },
      {
        "src": "/early-works/music-entertainment-65.webp",
        "width": 850,
        "height": 601,
        "title": "Asher Roth",
        "note": "Album Packaging",
        "blur": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADwAQCdASoMAAkAAsBMJYgCdADds+p97YAA/cAbxDjNxttHaypXFfYLZ+H3rdgPDlbb0kMoGK6kr5tK0DtIWZuf3HI8EVtJydG17iRPiUMiXAr7jrSJvAAA"
      },
      {
        "src": "/early-works/music-entertainment-66.webp",
        "width": 850,
        "height": 556,
        "title": "Asher Roth",
        "note": "Album Packaging",
        "blur": "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAADQAQCdASoMAAgAAsBMJZACdADdlLZ6mAD++vD25cY6XizpiNkZXxVJCc/4KDci2KCI+RaBR8ZnxkAA"
      },
      {
        "src": "/early-works/music-entertainment-67.webp",
        "width": 1700,
        "height": 1133,
        "title": "Ying Yang Twins",
        "note": "",
        "blur": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAAAwAgCdASoMAAgAAsBMJYwCdAYr7wfBlkhzWAD+5vI2eKXqzF8RXoGZTAbeQnRUfIEyw8P/pelvU+XTz8U46Hxw/OyW95+oV4fyypKQlNZ0IXJZQAA="
      },
      {
        "src": "/early-works/music-entertainment-68.webp",
        "width": 1700,
        "height": 1457,
        "title": "Ying Yang Twins",
        "note": "",
        "blur": "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAAAwAgCdASoMAAoAAsBMJQBOj+ADMGTLbSaVAAD+9nv3n2/637xI6DXtJL7pvYcw0+/pDrzdDM/OUv/Qzrzv6eP1EyqwCfF3+bAf9ufx9wr0fsMAY/5k3O2UAAA="
      },
      {
        "src": "/early-works/music-entertainment-69.webp",
        "width": 849,
        "height": 1200,
        "title": "Verse Simmonds",
        "note": "",
        "blur": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAADQAQCdASoIAAwAAsBMJQBOgB6IXimoAAD+7629CBNj9k99jXbZZxP6ir7Ch0Xh+6dIOmA4bkhkKJB3bzqz2KM9Oep2GNMa6KDKyq/blF3jYGAAAAA="
      },
      {
        "src": "/early-works/music-entertainment-70.webp",
        "width": 850,
        "height": 567,
        "title": "Verse Simmonds",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADQAQCdASoMAAgAAsBMJZwAAl24ptuAQAD8NR1GQoWidyKzQJVYeDpWhKsdTA+ddH2BvYNxELu//2xmyOgQAA=="
      },
      {
        "src": "/early-works/music-entertainment-71.webp",
        "width": 850,
        "height": 535,
        "title": "Ace Hood",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAADwAQCdASoMAAgAAsBMJYwAAvrfVHfgowAA/vEjSUgiHYH/Djm8p2hKRoamdssitcx4qXjtBM9yKozqONpdNbGuwTNbIAAA"
      },
      {
        "src": "/early-works/music-entertainment-72.webp",
        "width": 850,
        "height": 680,
        "title": "Ace Hood",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADQAQCdASoMAAoAAsBMJYwC7ADcdaH1AAD+82NQE9I/POsNjc8FhXuzWB+J88NxdFPP0oNI66mVHWtghVDoMTlgf2KHkJ5cmwRiv6C6rRAAAA=="
      },
      {
        "src": "/early-works/music-entertainment-73.webp",
        "width": 850,
        "height": 567,
        "title": "Jay Sean",
        "note": "",
        "blur": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAACwAQCdASoMAAgAAsBMJZQCdADZjbqgAP7inXuu/rZPkQdsYgLYPlNrl9xVoqp8anTawwy+B2y3D/mOHxyk+tTBmi0j48i5eIgtDnR0Ud5AS+QaqseH83AA"
      },
      {
        "src": "/early-works/music-entertainment-74.webp",
        "width": 800,
        "height": 1200,
        "title": "Jay Sean",
        "note": "",
        "blur": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADQAQCdASoIAAwAAsBMJQBdgB6H6KLaTAD++EUWFdYn+bzSyb68ENu6nvrlIK00rzEm2qUfvtUzVcuOPmKa5lzZ0L08IuhxbNCr77kZYAAAAA=="
      },
      {
        "src": "/early-works/music-entertainment-75.webp",
        "width": 800,
        "height": 1200,
        "title": "Rosco Dash",
        "note": "Album Packaging",
        "blur": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADQAQCdASoIAAwAAsBMJZwAAv93M0NusAD+2HxZbwm1DX1RZ19IYbS/M0xo10xcjbBmBDlPSvwTPkC/oUwzQxkMK6oB5hLHmT6VkQqsbrAAAA=="
      },
      {
        "src": "/early-works/music-entertainment-76.webp",
        "width": 800,
        "height": 1200,
        "title": "Rosco Dash",
        "note": "Album Packaging",
        "blur": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAgCdASoIAAwAAsBMJZQAAt0KXgHzNjQAAP5g58v+FfDXx2vi81iapD6nWAInNsvUiTpnjOJyVD3LbxEeRlsP5hqw4n5eoQT1zwEdgAA="
      },
      {
        "src": "/early-works/music-entertainment-77.webp",
        "width": 800,
        "height": 1200,
        "title": "",
        "note": "",
        "blur": "data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAACwAQCdASoIAAwAAsBMJZwAAloWEk+AAP7vF9fQk3ctR2J5H0B+3+LmPwCllIJRjtEPv0AA"
      },
      {
        "src": "/early-works/music-entertainment-78.webp",
        "width": 800,
        "height": 1200,
        "title": "",
        "note": "",
        "blur": "data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAAAwAgCdASoIAAwAAsBMJYgC7AYsZbMe4gA2wAD+4p5pfVCByYW8WI8etI1ziW4Ys/lJ+rBbr/iTHCGChRjyCDDnn6e45yAyGIyFNww8tYbrvYbIVEj/R+t+ByAAAA=="
      },
      {
        "src": "/early-works/music-entertainment-79.webp",
        "width": 800,
        "height": 1200,
        "title": "",
        "note": "",
        "blur": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAgCdASoIAAwAAsBMJZQCdAYtBbZnz0CAAP64Mq4JKrWYZTKJbsQqHMWxfM4L31JlGaQ6FQVpPWGKGOdbduvP2zIBCVih6GyVRCgyoAA="
      },
      {
        "src": "/early-works/music-entertainment-80.webp",
        "width": 800,
        "height": 1200,
        "title": "",
        "note": "",
        "blur": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAgCdASoIAAwAAsBMJZQC7AEWzORXar3AAP7KJ+XfSG1Ae/iX1jipQSFh3fsFpdO0z/5j3VIR7/mBAcSPd3QlMThsXI2cLTFFtlo92AA="
      },
      {
        "src": "/early-works/music-entertainment-81.webp",
        "width": 849,
        "height": 1200,
        "title": "",
        "note": "",
        "blur": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAADQAQCdASoIAAwAAsBMJYwCdADzYq/6wAD+C/dEbVE7A9c7RuBAXKGKtYaAlcoJYudI7FHxZviEHZ0Nws6xryWR9uuKaIRK95P86Qmhfk6g+qAAAAA="
      },
      {
        "src": "/early-works/music-entertainment-82.webp",
        "width": 849,
        "height": 1200,
        "title": "",
        "note": "",
        "blur": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAABwAgCdASoIAAwAAsBMJZQCdIDf6AAzwkkiYszwAP7oqz6tt0ZZ0dgibmt8o3OMJk1RVC/ZDHitX7OizmVtE16etETLqWaK2MWBzvYrIrF2QAAA"
      }
    ]
  }
];
