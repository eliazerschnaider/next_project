import { Button } from "@/components/ui/button"
import{ Input } from "@/components/ui/input"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { MailOpenIcon } from "lucide-react"
import { Plus } from "lucide-react"
import { Separator } from "@radix-ui/react-separator"
import { Badge } from "@/components/ui/badge"
import { List,Check, Timer,SquarePen, Trash,ListCheck,Sigma } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Dialog, DialogContent, DialogHeader,DialogTitle, DialogTrigger } from "@/components/ui/dialog"









function Home () {
  return(
    <main className="w-full h-screen bg-gray-100 flex justify-center items-center">
    
      <Card className="w-lg ">
        
        <CardHeader className="flex gap-2">
         <Input placeholder="Digite seu nome" />
         <Button variant="outline" className=" cursor-pointer"> <Plus /> Cadastrar </Button>
        </CardHeader>

        

        
        <CardContent>
          <Separator className="mb-4"/>

          <div className="Flex gap-2">
            <Badge className="cursor-pointer"><List/> Todas </Badge>
            <Badge className="cursor-pointer"> <Timer /> Não finalizado </Badge>
            <Badge className="cursor-pointer"> <Check /> Finalizado</Badge> 
          </div>


          

          <div className="  mt-4 border-b-1">
            <div className=" h-14 flex justify-between items-center border-t-1">
              <div className="w-1 h-full bg-green-300"></div>
              <p className="flex-1 px-2 text-sm">Estudar React</p>
              <div className="flex items-center gap-2"> 
                <Dialog> 
               <DialogTrigger asChild>
                <SquarePen size={16} className="cursor-pointer"/>
               </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                 <DialogTitle>Editar Tarefa</DialogTitle>
                </DialogHeader>

                <div className="flex gap-2">
                  <Input placeholder="Editar Tarefa"></Input>
                  <Button className="cursor-pointer">Editar</Button>

                </div>
            </DialogContent>
             
            </Dialog>

                <Trash size={16} className="cursor-pointer"/>
              </div>
            </div> 

          </div>

          
          

          <div className="flex justify-between mt-4">

            <div className="flex gap-2 items-center">
              <ListCheck size={18}/>
              <p className="text-xs">Tarefas conluidas (3/3)</p>

            </div>

            <AlertDialog>
            <AlertDialogTrigger asChild>
               
              <Button className="text-xs h-7 cursor-pointer" variant="outline"> 
              <Trash/>Limpar tarefas concluidas</Button>

           
            </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogTitle>Tem certeza que deseja Excluir x itens</AlertDialogTitle>
                 <AlertDialogAction>Continuar</AlertDialogAction>
                 <AlertDialogCancel>Cancelar</AlertDialogCancel>
                
                
            </AlertDialogContent>
          </AlertDialog>

           
            

            
          
          </div>
          
          <div className="bg-gray-100 h-2 w-full mt-4 rounded-md">
                <div className="h-full w-53 bg-blue-500 rounded-md " style={{ width: "50%" }}>

              </div>

          </div>

          <div className="flex justify-end items-center mt-2">

            <Sigma size={18}></Sigma>
            <p className="text-xs">3 tarefas no total </p>

          </div>

          

          




        </CardContent>

        
        
        
      
      </Card>
    </main>
  )
}

export default Home