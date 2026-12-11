import { Center, SimpleGrid } from "@chakra-ui/react"
import { Navigate, useParams } from "react-router-dom"
import { useContext } from "react"
import CardInfo from "../components/CardInfo"
import { AppContext } from "../components/AppContext"

const Conta = () => {
    const { id } = useParams()
    const { user } = useContext(AppContext)

    const actualData = new Date()

    if (!user || id !== user.id) {
        return <Navigate to='/' replace />
    }
  
    return (
        <Center>
            <SimpleGrid columns={2} spacing={8} paddingTop={16}>
                <CardInfo mainContent={`Bem vinda ${user.name}`} content={`${actualData.getDay()} / ${actualData.getMonth()} / ${actualData.getFullYear()} ${actualData.getHours()}:${actualData.getMinutes()}`} />
                <CardInfo mainContent='Saldo' content={`R$ ${user.balance}`}/>
            </SimpleGrid>    
        </Center>
    )
}

export default Conta
