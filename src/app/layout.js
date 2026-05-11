import './globals.css';

export const metadata = {
  title: 'azDiagram | Story-to-Diagram Workspace',
  description: 'The requirement orchestration platform for Product Teams.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
