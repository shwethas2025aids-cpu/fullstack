import Parent from '@/components/ui/Parent'
import Count from '../hooks/Count'
import { StudentContext } from '@/StudentContext'
import SocketDemo from '@/SocketDemo'
import SendMessage from '@/SendMessage';

const About = () => {
    let StudentName = "Shwetha"
    return (
        <div className="flex flex-col items-center gap-4 p-5">

            <h1>About Page</h1>
            <SocketDemo />
            <SendMessage />

            

            <Count />

            <StudentContext.Provider value={StudentName}>
            <Parent />
            </StudentContext.Provider>
        </div>
    )
}

export default About