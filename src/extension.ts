import * as vscode from 'vscode';

// Interfaces for our particle system
interface ParticleFrame {
    decoration: vscode.TextEditorDecorationType;
    offset: number;
}

export function activate(context: vscode.ExtensionContext) {
    console.log('Grimoire Mana Particles Active!');

    // 1. Define the particle styles (Gold and Purple specks)
    // We create a few variations to look "random"
    const particleStyles = [
        { color: '#FFD700', char: '✨' }, // Gold sparkles
        { color: '#9333EA', char: '°' },  // Purple dots
        { color: '#FFFFFF', char: '+' },  // White crosses
        { color: '#FFA500', char: '.' }   // Orange dust
    ];

    // Helper to create a decoration type for a specific offset (simulating movement)
    function createParticleDecoration(offsetX: number, offsetY: number, char: string, color: string): vscode.TextEditorDecorationType {
        return vscode.window.createTextEditorDecorationType({
            textDecoration: 'none',
            rangeBehavior: vscode.DecorationRangeBehavior.ClosedClosed,
            after: {
                contentText: char,
                color: color,
                margin: `${offsetY}px 0 0 ${offsetX}px`, // Move particle relative to cursor
                fontWeight: 'bold'
            }
        });
    }

    // cache decorations to avoid recreating them constantly (simple pool strategy)
    // We will create 2 "directions" for improved performance vs true randomness
    const particlesUpRight = [
        createParticleDecoration(5, -10, '✨', '#FFD700'),  // Frame 1
        createParticleDecoration(10, -20, '✨', 'rgba(255, 215, 0, 0.5)'), // Frame 2 (fading/moving)
    ];

    const particlesDownLeft = [
        createParticleDecoration(-5, 5, '°', '#9333EA'),
        createParticleDecoration(-10, 10, '°', 'rgba(147, 51, 234, 0.5)'),
    ];


    // The main Glow is still nice to have as a base
    const manaGlow = vscode.window.createTextEditorDecorationType({
        backgroundColor: 'rgba(147, 51, 234, 0.2)',
        borderRadius: '3px',
        textDecoration: 'box-shadow: 0 0 5px rgba(147, 51, 234, 0.8)'
    });

    // Listen for changes
    const changeListener = vscode.workspace.onDidChangeTextDocument(event => {
        const editor = vscode.window.activeTextEditor;
        if (!editor || event.document !== editor.document) return;
        if (editor.document.languageId !== 'grimoire') return;
        if (event.contentChanges.length === 0) return;

        // Get cursor positions from changes
        const ranges = event.contentChanges.map(change => {
            const pos = change.range.start.translate(0, change.text.length);
            return new vscode.Range(pos, pos);
        });

        // 1. Apply Base Glow (Immediate)
        editor.setDecorations(manaGlow, ranges);
        setTimeout(() => editor.setDecorations(manaGlow, []), 100);

        // 2. Animate Particles
        // Frame 1
        editor.setDecorations(particlesUpRight[0], ranges);
        editor.setDecorations(particlesDownLeft[0], ranges);

        // Frame 2 (Move outward)
        setTimeout(() => {
            editor.setDecorations(particlesUpRight[0], []);
            editor.setDecorations(particlesDownLeft[0], []);

            editor.setDecorations(particlesUpRight[1], ranges);
            editor.setDecorations(particlesDownLeft[1], ranges);
        }, 80);

        // Clear Frame 2
        setTimeout(() => {
            editor.setDecorations(particlesUpRight[1], []);
            editor.setDecorations(particlesDownLeft[1], []);
        }, 200);
    });

    context.subscriptions.push(changeListener, manaGlow);
    // Note: In a production app we should also dispose all the particle decorations
}

export function deactivate() { }
