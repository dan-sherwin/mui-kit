import { withDefaultConfig } from 'react-docgen-typescript';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const parser = withDefaultConfig({
    savePropValueAsString: true,
});

const componentDir = path.resolve(__dirname, 'src');
const outputPath = path.resolve(__dirname, 'README.md');

function getAllTSXFiles(dir: string): string[] {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    return entries.flatMap(entry => {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            return getAllTSXFiles(fullPath);
        } else if (entry.isFile() && fullPath.endsWith('.tsx')) {
            return [fullPath];
        }
        return [];
    });
}

const files = getAllTSXFiles(componentDir);

let markdown = '# MUI Kit\n\n';

files.forEach(file => {
    const docs = parser.parse(file);

    docs.forEach(doc => {
        markdown += `## ${doc.displayName}\n\n`;
        markdown += `${doc.description}\n\n`;

        if (doc.props && Object.keys(doc.props).length > 0) {
            markdown += `### Props\n\n`;
            markdown += `| Name | Type | Default | Description |\n`;
            markdown += `| ---- | ---- | ------- | ----------- |\n`;

            Object.entries(doc.props).forEach(([name, prop]) => {
                const type = prop.type.name;
                const defaultValue = prop.defaultValue?.value || '';
                const description = prop.description.replace(/\n/g, ' ');
                markdown += `| \`${name}\` | \`${type}\` | \`${defaultValue}\` | ${description} |\n`;
            });

            markdown += '\n';
        }
    });
});

fs.writeFileSync(outputPath, markdown, 'utf-8');
console.log(`README.md generated at ${outputPath}`);
