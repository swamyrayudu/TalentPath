/** Small clean-ups before code goes to the compiler, such as removing input prompts. */
export function formatCode(code: string, language: string): string {
  let formatted = code;
  
  if (language === 'python') {
    // Replace tabs with spaces
    formatted = code.split('\n')
      .map(line => line.replace(/\t/g, '    '))
      .join('\n');
    
    // Remove prompt text from input() calls to prevent it from appearing in output
    // This converts input("enter: ") to input()
    formatted = formatted.replace(/input\s*\(\s*["'][^"']*["']\s*\)/g, 'input()');
  }
  
  if (language === 'javascript') {
    // Remove prompt text from readline or prompt calls
    // For Node.js readline: question("prompt", callback) -> question("", callback)
    formatted = formatted.replace(/question\s*\(\s*["'][^"']*["']\s*,/g, 'question("",');
  }
  
  if (language === 'java') {
    // Remove prompt text from System.out.print before scanner input
    // This removes lines like: System.out.print("Enter name: ");
    const lines = formatted.split('\n');
    const cleanedLines = lines.filter((line, index) => {
      // Check if this is a print statement followed by a scanner read
      if (line.includes('System.out.print') && !line.includes('println')) {
        const nextLine = lines[index + 1];
        if (nextLine && (nextLine.includes('sc.next') || nextLine.includes('scanner.next'))) {
          return false; // Remove the print statement
        }
      }
      return true;
    });
    formatted = cleanedLines.join('\n');
    
    if (!formatted.includes('class Main')) {
      formatted = formatted.replace(/public\s+class\s+\w+/g, 'public class Main');
    }
  }
  
  if (language === 'cpp' || language === 'c') {
    // Remove cout/printf prompt statements before cin/scanf
    const lines = formatted.split('\n');
    const cleanedLines = lines.filter((line, index) => {
      // Remove cout statements before cin
      if ((line.includes('cout') && line.includes('<<') && !line.includes('cin')) ||
          (line.includes('printf') && !line.includes('scanf'))) {
        const nextLine = lines[index + 1];
        if (nextLine && (nextLine.includes('cin') || nextLine.includes('scanf'))) {
          return false; // Remove the output statement
        }
      }
      return true;
    });
    formatted = cleanedLines.join('\n');
  }
  
  if (language === 'go') {
    // Remove fmt.Print statements before fmt.Scan
    const lines = formatted.split('\n');
    const cleanedLines = lines.filter((line, index) => {
      if (line.includes('fmt.Print') && !line.includes('fmt.Scan')) {
        const nextLine = lines[index + 1];
        if (nextLine && nextLine.includes('fmt.Scan')) {
          return false; // Remove the print statement
        }
      }
      return true;
    });
    formatted = cleanedLines.join('\n');
  }
  
  return formatted;
}
