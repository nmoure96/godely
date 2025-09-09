import { Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted mt-16 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold font-montserrat text-lg mb-4 text-primary">GooDely</h3>
            <p className="text-sm text-muted-foreground">
              Tu app de delivery favorita. Comida y productos a domicilio.
            </p>
          </div>

          <div>
            <h4 className="font-semibold font-montserrat mb-4">Para Comercios</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/comercios" className="text-muted-foreground hover:text-primary">
                  Unite a nosotros
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Portal de comercios
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Comisiones
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold font-montserrat mb-4">Para Repartidores</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/repartidores" className="text-muted-foreground hover:text-primary">
                  Trabajá con nosotros
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Requisitos
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Ganancias
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold font-montserrat mb-4">Ayuda</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/faq" className="text-muted-foreground hover:text-primary">
                  Preguntas Frecuentes
                </a>
              </li>
              <li>
                <a href="/terminos" className="text-muted-foreground hover:text-primary">
                  Términos y Condiciones
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a href="/registro" className="text-muted-foreground hover:text-primary">
                  Crear Cuenta
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground mb-4 md:mb-0">© 2024 GooDely. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="text-muted-foreground hover:text-primary">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary">
              <Twitter className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
