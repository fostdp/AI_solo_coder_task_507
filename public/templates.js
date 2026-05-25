const PixelTemplates = {
    templates: [
        {
            id: 'mario',
            name: '马里奥头像',
            category: '游戏',
            tags: ['经典', '任天堂'],
            difficulty: '中等',
            popularity: 95,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                for(let x=4; x<9; x++) p[0][x] = '#FF0000';
                for(let x=3; x<11; x++) p[1][x] = '#FF0000';
                for(let x=3; x<6; x++) p[2][x] = '#8B4513';
                p[2][6] = '#FFD700'; p[2][7] = '#FFD700'; p[2][9] = '#FFD700';
                p[3][2] = '#8B4513'; p[3][3] = '#FFD700'; p[3][4] = '#8B4513';
                p[3][5] = '#FFD700'; p[3][6] = '#FFD700'; p[3][7] = '#FFD700';
                p[3][9] = '#FFD700'; p[3][10] = '#FFD700'; p[3][11] = '#FFD700';
                p[4][2] = '#8B4513'; p[4][3] = '#FFD700'; p[4][4] = '#8B4513';
                p[4][5] = '#8B4513'; p[4][6] = '#FFD700'; p[4][7] = '#FFD700';
                p[4][8] = '#FFD700'; p[4][10] = '#FFD700'; p[4][11] = '#FFD700'; p[4][12] = '#FFD700';
                for(let x=3; x<7; x++) p[5][x] = '#8B4513';
                for(let x=7; x<11; x++) p[5][x] = '#FFD700';
                for(let x=4; x<10; x++) p[6][x] = '#FFD700';
                p[7][3] = '#FF0000'; p[7][4] = '#FF0000'; p[7][5] = '#0000FF';
                p[7][6] = '#FF0000'; p[7][7] = '#FF0000'; p[7][8] = '#0000FF';
                p[8][2] = '#FF0000'; p[8][3] = '#FF0000'; p[8][4] = '#FF0000';
                p[8][5] = '#0000FF'; p[8][6] = '#FF0000'; p[8][7] = '#FF0000';
                p[8][8] = '#0000FF'; p[8][9] = '#FF0000'; p[8][10] = '#FF0000';
                p[9][1] = '#FF0000'; p[9][2] = '#FF0000'; p[9][3] = '#FF0000'; p[9][4] = '#FF0000';
                p[9][5] = '#0000FF'; p[9][6] = '#0000FF'; p[9][7] = '#0000FF'; p[9][8] = '#0000FF';
                p[9][9] = '#FF0000'; p[9][10] = '#FF0000'; p[9][11] = '#FF0000'; p[9][12] = '#FF0000';
                p[10][1] = '#8B4513'; p[10][2] = '#8B4513'; p[10][3] = '#FF0000'; p[10][10] = '#FF0000'; p[10][11] = '#8B4513';
                p[11][1] = '#8B4513'; p[11][2] = '#8B4513'; p[11][3] = '#8B4513';
                p[11][10] = '#8B4513'; p[11][11] = '#8B4513'; p[11][12] = '#8B4513';
                p[12][1] = '#8B4513'; p[12][2] = '#8B4513'; p[12][3] = '#8B4513'; p[12][4] = '#8B4513';
                p[12][9] = '#8B4513'; p[12][10] = '#8B4513'; p[12][11] = '#8B4513'; p[12][12] = '#8B4513';
                for(let x=3; x<11; x++) p[13][x] = '#8B4513';
                p[14][4] = '#8B4513'; p[14][5] = '#8B4513'; p[14][6] = '#FFD700'; p[14][7] = '#FFD700';
                p[14][8] = '#8B4513'; p[14][9] = '#8B4513';
                p[15][5] = '#8B4513'; p[15][6] = '#FFD700'; p[15][7] = '#FFD700'; p[15][8] = '#8B4513';
                return p;
            })(),
            palette: ['#FF0000','#FFD700','#8B4513','#0000FF','#FFFFFF']
        },
        {
            id: 'heart',
            name: '爱心',
            category: '图标',
            tags: ['浪漫', '简单'],
            difficulty: '简单',
            popularity: 90,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                const heart = [
                    [4,2],[5,2],[7,2],[8,2],[10,2],[11,2],
                    [3,3],[4,3],[5,3],[6,3],[7,3],[8,3],[9,3],[10,3],[11,3],[12,3],
                    [2,4],[3,4],[4,4],[5,4],[6,4],[7,4],[8,4],[9,4],[10,4],[11,4],[12,4],[13,4],
                    [2,5],[3,5],[4,5],[5,5],[6,5],[7,5],[8,5],[9,5],[10,5],[11,5],[12,5],[13,5],
                    [2,6],[3,6],[4,6],[5,6],[6,6],[7,6],[8,6],[9,6],[10,6],[11,6],[12,6],[13,6],
                    [3,7],[4,7],[5,7],[6,7],[7,7],[8,7],[9,7],[10,7],[11,7],[12,7],
                    [4,8],[5,8],[6,8],[7,8],[8,8],[9,8],[10,8],[11,8],
                    [5,9],[6,9],[7,9],[8,9],[9,9],[10,9],
                    [6,10],[7,10],[8,10],[9,10],
                    [7,11],[8,11]
                ];
                heart.forEach(([x, y]) => p[y][x] = '#FF0000');
                return p;
            })(),
            palette: ['#FF0000','#FFFFFF']
        },
        {
            id: 'mushroom',
            name: '蘑菇',
            category: '游戏',
            tags: ['经典', '简单'],
            difficulty: '简单',
            popularity: 88,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                for(let x=3; x<13; x++) p[3][x] = '#FF0000';
                for(let x=2; x<14; x++) p[4][x] = '#FF0000';
                for(let x=1; x<15; x++) p[5][x] = '#FF0000';
                for(let x=0; x<16; x++) p[6][x] = '#FF0000';
                for(let x=0; x<16; x++) p[7][x] = '#FFFFFF';
                for(let x=4; x<12; x++) p[8][x] = '#8B4513';
                for(let x=3; x<13; x++) p[9][x] = '#8B4513';
                for(let x=2; x<14; x++) p[10][x] = '#8B4513';
                for(let x=2; x<14; x++) p[11][x] = '#8B4513';
                for(let x=3; x<13; x++) p[12][x] = '#8B4513';
                for(let x=4; x<12; x++) p[13][x] = '#8B4513';
                p[4][5] = '#FFFFFF'; p[4][10] = '#FFFFFF';
                p[5][3] = '#FFFFFF'; p[5][12] = '#FFFFFF';
                return p;
            })(),
            palette: ['#FF0000','#8B4513','#FFFFFF']
        },
        {
            id: 'star',
            name: '星星',
            category: '图标',
            tags: ['闪亮', '简单'],
            difficulty: '简单',
            popularity: 85,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                for(let x=7; x<9; x++) p[1][x] = '#FFD700';
                for(let x=6; x<10; x++) p[2][x] = '#FFD700';
                for(let x=5; x<11; x++) p[3][x] = '#FFD700';
                for(let x=0; x<16; x++) p[4][x] = '#FFD700';
                for(let x=1; x<15; x++) p[5][x] = '#FFD700';
                for(let x=3; x<13; x++) p[6][x] = '#FFD700';
                for(let x=4; x<12; x++) p[7][x] = '#FFD700';
                for(let x=2; x<6; x++) p[8][x] = '#FFD700';
                for(let x=10; x<14; x++) p[8][x] = '#FFD700';
                for(let x=1; x<5; x++) p[9][x] = '#FFD700';
                for(let x=11; x<15; x++) p[9][x] = '#FFD700';
                for(let x=0; x<4; x++) p[10][x] = '#FFD700';
                for(let x=12; x<16; x++) p[10][x] = '#FFD700';
                return p;
            })(),
            palette: ['#FFD700','#FFFFFF']
        },
        {
            id: 'ghost',
            name: '幽灵',
            category: '游戏',
            tags: ['可爱', '万圣节'],
            difficulty: '简单',
            popularity: 82,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                for(let x=5; x<11; x++) p[3][x] = '#E0E0E0';
                for(let x=4; x<12; x++) p[4][x] = '#E0E0E0';
                for(let x=3; x<13; x++) p[5][x] = '#E0E0E0';
                for(let x=3; x<13; x++) p[6][x] = '#E0E0E0';
                for(let x=3; x<13; x++) p[7][x] = '#E0E0E0';
                for(let x=3; x<13; x++) p[8][x] = '#E0E0E0';
                for(let x=3; x<13; x++) p[9][x] = '#E0E0E0';
                for(let x=3; x<13; x++) p[10][x] = '#E0E0E0';
                for(let x=3; x<5; x++) p[11][x] = '#E0E0E0';
                for(let x=6; x<8; x++) p[11][x] = '#E0E0E0';
                for(let x=9; x<11; x++) p[11][x] = '#E0E0E0';
                for(let x=12; x<13; x++) p[11][x] = '#E0E0E0';
                p[6][5] = '#0000FF'; p[6][9] = '#0000FF';
                p[7][5] = '#0000FF'; p[7][9] = '#0000FF';
                return p;
            })(),
            palette: ['#E0E0E0','#0000FF','#FFFFFF']
        },
        {
            id: 'emoji-happy',
            name: '开心表情',
            category: '表情',
            tags: ['表情', '简单'],
            difficulty: '简单',
            popularity: 92,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                for(let x=4; x<12; x++) p[3][x] = '#FFD700';
                for(let x=3; x<13; x++) p[4][x] = '#FFD700';
                for(let x=2; x<14; x++) p[5][x] = '#FFD700';
                for(let x=2; x<14; x++) p[6][x] = '#FFD700';
                for(let x=2; x<14; x++) p[7][x] = '#FFD700';
                for(let x=2; x<14; x++) p[8][x] = '#FFD700';
                for(let x=2; x<14; x++) p[9][x] = '#FFD700';
                for(let x=3; x<13; x++) p[10][x] = '#FFD700';
                for(let x=4; x<12; x++) p[11][x] = '#FFD700';
                p[5][5] = '#000000'; p[5][10] = '#000000';
                p[6][5] = '#000000'; p[6][10] = '#000000';
                for(let x=5; x<11; x++) p[8][x] = '#000000';
                p[7][4] = '#000000'; p[7][11] = '#000000';
                return p;
            })(),
            palette: ['#FFD700','#000000','#FFFFFF']
        },
        {
            id: 'emoji-sad',
            name: '难过表情',
            category: '表情',
            tags: ['表情', '简单'],
            difficulty: '简单',
            popularity: 80,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                for(let x=4; x<12; x++) p[3][x] = '#FFD700';
                for(let x=3; x<13; x++) p[4][x] = '#FFD700';
                for(let x=2; x<14; x++) p[5][x] = '#FFD700';
                for(let x=2; x<14; x++) p[6][x] = '#FFD700';
                for(let x=2; x<14; x++) p[7][x] = '#FFD700';
                for(let x=2; x<14; x++) p[8][x] = '#FFD700';
                for(let x=2; x<14; x++) p[9][x] = '#FFD700';
                for(let x=3; x<13; x++) p[10][x] = '#FFD700';
                for(let x=4; x<12; x++) p[11][x] = '#FFD700';
                p[5][5] = '#000000'; p[5][10] = '#000000';
                p[6][5] = '#000000'; p[6][10] = '#000000';
                for(let x=5; x<11; x++) p[9][x] = '#000000';
                p[8][4] = '#000000'; p[8][11] = '#000000';
                return p;
            })(),
            palette: ['#FFD700','#000000','#FFFFFF']
        },
        {
            id: 'emoji-cool',
            name: '墨镜表情',
            category: '表情',
            tags: ['表情', '酷'],
            difficulty: '简单',
            popularity: 85,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                for(let x=4; x<12; x++) p[3][x] = '#FFD700';
                for(let x=3; x<13; x++) p[4][x] = '#FFD700';
                for(let x=2; x<14; x++) p[5][x] = '#FFD700';
                for(let x=2; x<14; x++) p[6][x] = '#FFD700';
                for(let x=2; x<14; x++) p[7][x] = '#FFD700';
                for(let x=2; x<14; x++) p[8][x] = '#FFD700';
                for(let x=2; x<14; x++) p[9][x] = '#FFD700';
                for(let x=3; x<13; x++) p[10][x] = '#FFD700';
                for(let x=4; x<12; x++) p[11][x] = '#FFD700';
                for(let x=4; x<7; x++) p[5][x] = '#000000';
                for(let x=9; x<12; x++) p[5][x] = '#000000';
                for(let x=3; x<7; x++) p[6][x] = '#000000';
                for(let x=9; x<13; x++) p[6][x] = '#000000';
                p[5][7] = '#000000'; p[5][8] = '#000000';
                for(let x=5; x<11; x++) p[8][x] = '#000000';
                return p;
            })(),
            palette: ['#FFD700','#000000','#FFFFFF']
        },
        {
            id: 'tree',
            name: '圣诞树',
            category: '节日',
            tags: ['圣诞', '节日'],
            difficulty: '中等',
            popularity: 88,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                for(let x=7; x<9; x++) p[2][x] = '#228B22';
                for(let x=6; x<10; x++) p[3][x] = '#228B22';
                for(let x=5; x<11; x++) p[4][x] = '#228B22';
                for(let x=4; x<12; x++) p[5][x] = '#228B22';
                for(let x=3; x<13; x++) p[6][x] = '#228B22';
                for(let x=2; x<14; x++) p[7][x] = '#228B22';
                for(let x=3; x<13; x++) p[8][x] = '#228B22';
                for(let x=4; x<12; x++) p[9][x] = '#228B22';
                for(let x=5; x<11; x++) p[10][x] = '#228B22';
                for(let x=6; x<10; x++) p[11][x] = '#8B4513';
                for(let x=6; x<10; x++) p[12][x] = '#8B4513';
                for(let x=6; x<10; x++) p[13][x] = '#8B4513';
                p[4][7] = '#FF0000'; p[6][4] = '#FFD700';
                p[8][10] = '#0000FF'; p[5][9] = '#FF0000';
                p[3][7] = '#FFD700'; p[7][11] = '#00FFFF';
                p[9][6] = '#FF69B4';
                return p;
            })(),
            palette: ['#228B22','#8B4513','#FF0000','#FFD700','#0000FF','#00FFFF','#FF69B4','#FFFFFF']
        },
        {
            id: 'pumpkin',
            name: '南瓜灯',
            category: '节日',
            tags: ['万圣节', '恐怖'],
            difficulty: '中等',
            popularity: 86,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                for(let x=6; x<10; x++) p[2][x] = '#228B22';
                for(let x=4; x<12; x++) p[3][x] = '#FF8C00';
                for(let x=3; x<13; x++) p[4][x] = '#FF8C00';
                for(let x=2; x<14; x++) p[5][x] = '#FF8C00';
                for(let x=2; x<14; x++) p[6][x] = '#FFA500';
                for(let x=2; x<14; x++) p[7][x] = '#FFA500';
                for(let x=2; x<14; x++) p[8][x] = '#FFA500';
                for(let x=2; x<14; x++) p[9][x] = '#FF8C00';
                for(let x=3; x<13; x++) p[10][x] = '#FF8C00';
                for(let x=4; x<12; x++) p[11][x] = '#FF8C00';
                p[5][5] = '#000000'; p[5][10] = '#000000';
                p[6][5] = '#000000'; p[6][10] = '#000000';
                p[8][5] = '#000000'; p[8][6] = '#000000';
                p[8][9] = '#000000'; p[8][10] = '#000000';
                for(let x=7; x<9; x++) p[9][x] = '#000000';
                return p;
            })(),
            palette: ['#FF8C00','#FFA500','#228B22','#000000','#FFFFFF']
        },
        {
            id: 'rocket',
            name: '火箭',
            category: '科幻',
            tags: ['太空', '科技'],
            difficulty: '中等',
            popularity: 84,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                for(let x=7; x<9; x++) p[1][x] = '#C0C0C0';
                for(let x=6; x<10; x++) p[2][x] = '#C0C0C0';
                for(let x=5; x<11; x++) p[3][x] = '#C0C0C0';
                for(let x=5; x<11; x++) p[4][x] = '#FF0000';
                for(let x=5; x<11; x++) p[5][x] = '#C0C0C0';
                for(let x=5; x<11; x++) p[6][x] = '#C0C0C0';
                for(let x=4; x<12; x++) p[7][x] = '#C0C0C0';
                for(let x=3; x<13; x++) p[8][x] = '#C0C0C0';
                for(let x=2; x<14; x++) p[9][x] = '#C0C0C0';
                for(let x=3; x<13; x++) p[10][x] = '#FF4500';
                for(let x=4; x<12; x++) p[11][x] = '#FF6347';
                for(let x=5; x<11; x++) p[12][x] = '#FFD700';
                for(let x=6; x<10; x++) p[13][x] = '#FFA500';
                p[4][7] = '#00FFFF'; p[4][8] = '#00FFFF';
                return p;
            })(),
            palette: ['#C0C0C0','#FF0000','#FF4500','#FF6347','#FFD700','#FFA500','#00FFFF','#FFFFFF']
        },
        {
            id: 'alien',
            name: '外星人',
            category: '科幻',
            tags: ['太空', '可爱'],
            difficulty: '简单',
            popularity: 82,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                for(let x=6; x<10; x++) p[3][x] = '#32CD32';
                for(let x=5; x<11; x++) p[4][x] = '#32CD32';
                for(let x=4; x<12; x++) p[5][x] = '#32CD32';
                for(let x=4; x<12; x++) p[6][x] = '#32CD32';
                for(let x=4; x<12; x++) p[7][x] = '#32CD32';
                for(let x=5; x<11; x++) p[8][x] = '#32CD32';
                for(let x=5; x<11; x++) p[9][x] = '#32CD32';
                for(let x=6; x<10; x++) p[10][x] = '#32CD32';
                p[5][5] = '#000000'; p[5][6] = '#FFFFFF';
                p[5][9] = '#000000'; p[5][10] = '#FFFFFF';
                p[6][5] = '#000000'; p[6][10] = '#000000';
                for(let x=6; x<10; x++) p[8][x] = '#000000';
                return p;
            })(),
            palette: ['#32CD32','#000000','#FFFFFF']
        },
        {
            id: 'cat',
            name: '猫咪',
            category: '动物',
            tags: ['宠物', '可爱'],
            difficulty: '中等',
            popularity: 95,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                p[2][3] = '#FFA500'; p[2][12] = '#FFA500';
                p[3][2] = '#FFA500'; p[3][4] = '#FFA500';
                p[3][11] = '#FFA500'; p[3][13] = '#FFA500';
                for(let x=4; x<12; x++) p[4][x] = '#FFA500';
                for(let x=3; x<13; x++) p[5][x] = '#FFA500';
                for(let x=3; x<13; x++) p[6][x] = '#FFA500';
                for(let x=3; x<13; x++) p[7][x] = '#FFA500';
                for(let x=3; x<13; x++) p[8][x] = '#FFA500';
                for(let x=4; x<12; x++) p[9][x] = '#FFA500';
                for(let x=5; x<11; x++) p[10][x] = '#FFA500';
                for(let x=5; x<11; x++) p[11][x] = '#FFA500';
                for(let x=6; x<10; x++) p[12][x] = '#FFA500';
                p[5][5] = '#000000'; p[5][10] = '#000000';
                p[6][5] = '#000000'; p[6][10] = '#000000';
                p[5][6] = '#90EE90'; p[5][9] = '#90EE90';
                p[8][6] = '#FF69B4'; p[8][7] = '#FF69B4'; p[8][8] = '#FF69B4'; p[8][9] = '#FF69B4';
                p[7][5] = '#FFFFFF'; p[7][10] = '#FFFFFF';
                return p;
            })(),
            palette: ['#FFA500','#000000','#90EE90','#FF69B4','#FFFFFF']
        },
        {
            id: 'dog',
            name: '狗狗',
            category: '动物',
            tags: ['宠物', '忠诚'],
            difficulty: '中等',
            popularity: 93,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                p[3][2] = '#8B4513'; p[3][13] = '#8B4513';
                p[4][2] = '#8B4513'; p[4][13] = '#8B4513';
                for(let x=4; x<12; x++) p[4][x] = '#D2691E';
                for(let x=3; x<13; x++) p[5][x] = '#D2691E';
                for(let x=3; x<13; x++) p[6][x] = '#D2691E';
                for(let x=3; x<13; x++) p[7][x] = '#D2691E';
                for(let x=4; x<12; x++) p[8][x] = '#D2691E';
                for(let x=5; x<11; x++) p[9][x] = '#D2691E';
                for(let x=5; x<11; x++) p[10][x] = '#D2691E';
                for(let x=6; x<10; x++) p[11][x] = '#D2691E';
                p[5][5] = '#000000'; p[5][10] = '#000000';
                p[6][5] = '#000000'; p[6][10] = '#000000';
                p[6][6] = '#FFFFFF'; p[6][9] = '#FFFFFF';
                for(let x=6; x<10; x++) p[8][x] = '#000000';
                p[7][5] = '#FFFFFF'; p[7][10] = '#FFFFFF';
                return p;
            })(),
            palette: ['#D2691E','#8B4513','#000000','#FFFFFF']
        },
        {
            id: 'apple',
            name: '苹果',
            category: '食物',
            tags: ['水果', '健康'],
            difficulty: '简单',
            popularity: 87,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                p[2][7] = '#228B22';
                for(let x=6; x<10; x++) p[3][x] = '#FF0000';
                for(let x=5; x<11; x++) p[4][x] = '#FF0000';
                for(let x=4; x<12; x++) p[5][x] = '#FF0000';
                for(let x=4; x<12; x++) p[6][x] = '#FF0000';
                for(let x=4; x<12; x++) p[7][x] = '#FF0000';
                for(let x=4; x<12; x++) p[8][x] = '#FF0000';
                for(let x=5; x<11; x++) p[9][x] = '#FF0000';
                for(let x=5; x<11; x++) p[10][x] = '#DC143C';
                for(let x=6; x<10; x++) p[11][x] = '#DC143C';
                p[4][9] = '#FFFFFF';
                return p;
            })(),
            palette: ['#FF0000','#DC143C','#228B22','#FFFFFF']
        },
        {
            id: 'burger',
            name: '汉堡',
            category: '食物',
            tags: ['快餐', '美味'],
            difficulty: '中等',
            popularity: 89,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                for(let x=5; x<11; x++) p[3][x] = '#D2691E';
                for(let x=4; x<12; x++) p[4][x] = '#D2B48C';
                for(let x=4; x<12; x++) p[5][x] = '#00FF00';
                for(let x=3; x<13; x++) p[6][x] = '#FF0000';
                for(let x=4; x<12; x++) p[7][x] = '#FFFF00';
                for(let x=4; x<12; x++) p[8][x] = '#8B4513';
                for(let x=4; x<12; x++) p[9][x] = '#D2B48C';
                for(let x=5; x<11; x++) p[10][x] = '#D2691E';
                p[4][5] = '#FFFFFF'; p[4][8] = '#FFFFFF';
                return p;
            })(),
            palette: ['#D2691E','#D2B48C','#00FF00','#FF0000','#FFFF00','#8B4513','#FFFFFF']
        },
        {
            id: 'house',
            name: '小房子',
            category: '建筑',
            tags: ['家', '温馨'],
            difficulty: '中等',
            popularity: 85,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                p[2][7] = '#8B0000';
                for(let x=6; x<10; x++) p[3][x] = '#8B0000';
                for(let x=5; x<11; x++) p[4][x] = '#8B0000';
                for(let x=4; x<12; x++) p[5][x] = '#8B0000';
                for(let x=3; x<13; x++) p[6][x] = '#A52A2A';
                for(let x=3; x<13; x++) p[7][x] = '#FFF8DC';
                for(let x=3; x<13; x++) p[8][x] = '#FFF8DC';
                for(let x=3; x<13; x++) p[9][x] = '#FFF8DC';
                for(let x=3; x<13; x++) p[10][x] = '#FFF8DC';
                for(let x=3; x<13; x++) p[11][x] = '#FFF8DC';
                for(let x=6; x<10; x++) p[8][x] = '#8B4513';
                for(let x=6; x<10; x++) p[9][x] = '#8B4513';
                for(let x=6; x<10; x++) p[10][x] = '#8B4513';
                p[7][8] = '#FFD700';
                p[7][4] = '#87CEEB'; p[7][5] = '#87CEEB';
                p[7][10] = '#87CEEB'; p[7][11] = '#87CEEB';
                return p;
            })(),
            palette: ['#8B0000','#A52A2A','#FFF8DC','#8B4513','#FFD700','#87CEEB','#FFFFFF']
        },
        {
            id: 'sun',
            name: '太阳',
            category: '自然',
            tags: ['阳光', '温暖'],
            difficulty: '简单',
            popularity: 88,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#87CEEB'));
                for(let x=6; x<10; x++) p[1][x] = '#FFD700';
                for(let x=5; x<11; x++) p[2][x] = '#FFD700';
                for(let x=4; x<12; x++) p[3][x] = '#FFD700';
                for(let x=4; x<12; x++) p[4][x] = '#FFA500';
                for(let x=4; x<12; x++) p[5][x] = '#FFA500';
                for(let x=4; x<12; x++) p[6][x] = '#FFD700';
                for(let x=5; x<11; x++) p[7][x] = '#FFD700';
                for(let x=6; x<10; x++) p[8][x] = '#FFD700';
                p[0][7] = '#FFD700'; p[4][0] = '#FFD700'; p[4][15] = '#FFD700'; p[9][7] = '#FFD700';
                return p;
            })(),
            palette: ['#FFD700','#FFA500','#87CEEB']
        },
        {
            id: 'spacman',
            name: '吃豆人',
            category: '游戏',
            tags: ['经典', '街机'],
            difficulty: '简单',
            popularity: 91,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#000000'));
                for(let x=5; x<11; x++) p[4][x] = '#FFD700';
                for(let x=4; x<12; x++) p[5][x] = '#FFD700';
                for(let x=3; x<13; x++) p[6][x] = '#FFD700';
                for(let x=3; x<9; x++) p[7][x] = '#FFD700';
                for(let x=3; x<13; x++) p[8][x] = '#FFD700';
                for(let x=4; x<12; x++) p[9][x] = '#FFD700';
                for(let x=5; x<11; x++) p[10][x] = '#FFD700';
                p[6][6] = '#0000FF';
                p[3][2] = '#FFFFFF'; p[3][13] = '#FFFFFF';
                p[7][2] = '#FFFFFF'; p[7][13] = '#FFFFFF';
                return p;
            })(),
            palette: ['#FFD700','#0000FF','#000000','#FFFFFF']
        },
        {
            id: 'trophy',
            name: '奖杯',
            category: '图标',
            tags: ['成就', '胜利'],
            difficulty: '简单',
            popularity: 83,
            width: 16,
            height: 16,
            thumbnail: null,
            pixels: (function() {
                const p = Array(16).fill().map(() => Array(16).fill('#FFFFFF'));
                for(let x=6; x<10; x++) p[2][x] = '#FFD700';
                for(let x=5; x<11; x++) p[3][x] = '#FFD700';
                for(let x=4; x<12; x++) p[4][x] = '#FFD700';
                for(let x=4; x<12; x++) p[5][x] = '#FFA500';
                for(let x=5; x<11; x++) p[6][x] = '#FFA500';
                for(let x=6; x<10; x++) p[7][x] = '#FFD700';
                for(let x=7; x<9; x++) p[8][x] = '#8B4513';
                for(let x=6; x<10; x++) p[9][x] = '#8B4513';
                for(let x=5; x<11; x++) p[10][x] = '#8B4513';
                p[4][6] = '#FFFFFF'; p[4][9] = '#FFFFFF';
                return p;
            })(),
            palette: ['#FFD700','#FFA500','#8B4513','#FFFFFF']
        }
    ],

    recommendedPalettes: [
        {
            id: 'retro-game',
            name: '复古游戏',
            colors: ['#FF0000','#00FF00','#0000FF','#FFFF00','#000000','#FFFFFF','#FF00FF','#00FFFF'],
            description: '经典8位游戏配色',
            tags: ['游戏', '经典']
        },
        {
            id: 'pastel',
            name: '柔和粉彩',
            colors: ['#FFB6C1','#FFDAB9','#FFFACD','#E0FFFF','#E6E6FA','#F0FFF0','#FFF0F5','#F5F5DC'],
            description: '温柔的马卡龙色系',
            tags: ['温柔', '可爱']
        },
        {
            id: 'earth-tone',
            name: '大地色系',
            colors: ['#8B4513','#A0522D','#D2691E','#CD853F','#DEB887','#F5DEB3','#556B2F','#6B8E23'],
            description: '自然的大地色调',
            tags: ['自然', '温暖']
        },
        {
            id: 'neon',
            name: '霓虹炫彩',
            colors: ['#FF00FF','#00FFFF','#FF00FF','#39FF14','#FF3F3F','#00FF7F','#FF1493','#00BFFF'],
            description: '赛博朋克霓虹风',
            tags: ['科技', '炫酷']
        },
        {
            id: 'monochrome',
            name: '单色调',
            colors: ['#000000','#333333','#666666','#999999','#CCCCCC','#EEEEEE','#FFFFFF','#F8F8F8'],
            description: '经典黑白灰渐变',
            tags: ['简约', '经典']
        },
        {
            id: 'autumn',
            name: '秋日枫情',
            colors: ['#8B0000','#CD5C5C','#FF6347','#FF7F50','#FFA500','#FFD700','#DAA520','#B8860B'],
            description: '温暖的秋季配色',
            tags: ['秋天', '温暖']
        },
        {
            id: 'ocean',
            name: '深海蓝调',
            colors: ['#001F3F','#003366','#0059B3','#0074D9','#39CCCC','#7FDBFF','#01FF70','#2ECC40'],
            description: '海洋的深浅蓝色',
            tags: ['海洋', '冷静']
        },
        {
            id: 'candy',
            name: '糖果乐园',
            colors: ['#FF69B4','#FF1493','#FF6B6B','#FFE66D','#4ECDC4','#45B7D1','#96CEB4','#FFEAA7'],
            description: '甜蜜可爱的糖果色',
            tags: ['可爱', '甜蜜']
        },
        {
            id: 'sunset',
            name: '日落余晖',
            colors: ['#FF6B6B','#FF8E72','#FFB347','#FFD93D','#FF6B9D','#C44569','#F8B500','#FF4500'],
            description: '温暖的日落色彩',
            tags: ['黄昏', '浪漫']
        },
        {
            id: 'forest',
            name: '森林秘境',
            colors: ['#1B4332','#2D6A4F','#40916C','#52B788','#74C69D','#95D5B2','#B7E4C7','#D8F3DC'],
            description: '清新的森林绿色调',
            tags: ['自然', '清新']
        },
        {
            id: 'galaxy',
            name: '银河星空',
            colors: ['#0F0C29','#302B63','#240B36','#47176E','#7B2CBF','#9D4EDD','#C77DFF','#E0AAFF'],
            description: '神秘的宇宙紫蓝色调',
            tags: ['太空', '神秘']
        },
        {
            id: 'fire',
            name: '烈焰红唇',
            colors: ['#370617','#6A040F','#9D0208','#D00000','#DC2F02','#E85D04','#F48C06','#FAA307'],
            description: '热烈的红橙火焰色',
            tags: ['热情', '火焰']
        },
        {
            id: 'spring',
            name: '春日花语',
            colors: ['#FFCDB2','#FFB4A2','#E5989B','#B5838D','#6D6875','#9C89B8','#B392AC','#D8E2DC'],
            description: '柔和的春日粉色系',
            tags: ['春天', '柔和']
        },
        {
            id: 'minecraft',
            name: '我的世界',
            colors: ['#5D4037','#795548','#8D6E63','#4CAF50','#388E3C','#2196F3','#1976D2','#FFC107'],
            description: '经典游戏方块配色',
            tags: ['游戏', '方块']
        },
        {
            id: 'pokemon',
            name: '精灵宝可梦',
            colors: ['#FFCB05','#3B4CCA','#FF0000','#00FF00','#FF69B4','#9400D3','#FF8C00','#00CED1'],
            description: '皮卡丘主题配色',
            tags: ['卡通', '可爱']
        }
    ],

    colorSchemes: [
        {
            id: 'complementary',
            name: '互补色',
            description: '色轮上相对的颜色，对比强烈'
        },
        {
            id: 'analogous',
            name: '类似色',
            description: '色轮上相邻的颜色，和谐自然'
        },
        {
            id: 'triadic',
            name: '三角配色',
            description: '色轮上等距的三种颜色，平衡活泼'
        },
        {
            id: 'split-complementary',
            name: '分裂互补',
            description: '互补色的变体，更柔和的对比'
        }
    ],

    categories: ['全部', '游戏', '图标', '表情', '节日', '科幻', '动物', '食物', '建筑', '自然'],
    difficulties: ['简单', '中等', '困难'],
    sortOptions: ['热度', '最新', '难度', '名称']
};
