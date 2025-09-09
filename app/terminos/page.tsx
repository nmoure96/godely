import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function TerminosPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/registro">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver
              </Button>
            </Link>
            <Link href="/">
              <h1 className="text-2xl font-black font-montserrat text-primary">GooDely</h1>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-bold font-montserrat text-primary">Términos y Condiciones</CardTitle>
              <p className="text-muted-foreground">Última actualización: Enero 2024</p>
            </CardHeader>
            <CardContent className="prose prose-gray max-w-none">
              <div className="space-y-6">
                <section>
                  <h2 className="text-xl font-semibold font-montserrat mb-3">1. Aceptación de los Términos</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Al acceder y utilizar GooDely, usted acepta estar sujeto a estos términos y condiciones de uso. Si
                    no está de acuerdo con alguna parte de estos términos, no debe utilizar nuestro servicio.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold font-montserrat mb-3">2. Descripción del Servicio</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    GooDely es una plataforma de delivery que conecta usuarios con comercios locales para la entrega de
                    comida y productos. Actuamos como intermediarios entre usuarios, comercios y repartidores.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold font-montserrat mb-3">3. Registro de Usuario</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Para utilizar nuestros servicios, debe registrarse proporcionando información precisa y actualizada.
                    Es responsable de mantener la confidencialidad de su cuenta y contraseña.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold font-montserrat mb-3">4. Pedidos y Pagos</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Los precios mostrados incluyen impuestos cuando corresponda. Los costos de envío se calculan según
                    la distancia y disponibilidad. El pago se realiza contra entrega en efectivo.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold font-montserrat mb-3">5. Cancelaciones y Reembolsos</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Los pedidos pueden cancelarse antes de ser confirmados por el comercio. Una vez confirmado, las
                    cancelaciones están sujetas a las políticas del comercio correspondiente.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold font-montserrat mb-3">6. Responsabilidades</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    GooDely no es responsable por la calidad de los productos entregados, ya que actúa como
                    intermediario. Las reclamaciones sobre productos deben dirigirse directamente al comercio.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold font-montserrat mb-3">7. Privacidad</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Su privacidad es importante para nosotros. Recopilamos y utilizamos su información personal de
                    acuerdo con nuestra Política de Privacidad.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold font-montserrat mb-3">8. Modificaciones</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios serán
                    efectivos inmediatamente después de su publicación en la plataforma.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold font-montserrat mb-3">9. Contacto</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Para consultas sobre estos términos, puede contactarnos a través de nuestros canales oficiales de
                    atención al cliente.
                  </p>
                </section>
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <Link href="/registro">
                  <Button className="bg-primary hover:bg-primary/90">Volver al Registro</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
