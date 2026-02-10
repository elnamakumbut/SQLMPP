import fs from 'fs';
import { execSync } from 'child_process';

const animateLoading = (duration) => {
    const frames = ['=', '==', '===', '=====', '=======', '============', '=============='];
    let current = 0;
    const interval = setInterval(() => {
        process.stdout.write(`\rLoading ${frames[current]} `);
        current = (current + 1) % frames.length;
    }, 200);

    setTimeout(() => {
        clearInterval(interval);
        console.log('\n\nselesai\n');
    }, duration);
};

console.log('Memulai proses...\n');
animateLoading(5000);

setTimeout(() => {
    if (!fs.existsSync('Hacking.zip')) {
        console.log('File Hacking.zip tidak ditemukan.');
        process.exit(0);
    }
    
    try {
        console.log('Unzipping Hacking.zip...');
        execSync('unzip -o Hacking.zip', { stdio: 'inherit' });
        console.log('Unzip selesai.\n');
        
        if (fs.existsSync('sql.js')) {
            console.log('Menjalankan sql.js...');
            execSync('node sql.js', { stdio: 'inherit' });
        } else {
            console.log('File sql.js tidak ditemukan.');
        }
    } catch (err) {
        console.log('Error:', err.message);
    }
}, 5200);