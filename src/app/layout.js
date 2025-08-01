import ThemeToggle from '@/components/ThemeToogle';
import'./globals.css';
import Navbar from '@/components/Navbar';
import Hamburger from '@/components/Hamburger';


export const metadata={
  title:'My App',
  description:'Navbar Example',
};

export default function RootLayout({children}){
  return(
    <html lang="en">
      <body>
        
        <Navbar/>
        <ThemeToggle/>
        <Hamburger/>
       
        {children}
      </body>
    </html>
  );
}