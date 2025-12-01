import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';

const CompraExitosa = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const email = user?.email ?? 'su correo registrado';

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-primary p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-2xl">¡Compra realizada con éxito! 🎉</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            Gracias por tu compra. Tu boleta será enviada al correo <br />
            <span className="font-semibold">{email}</span>.
          </p>
          <p className="text-sm text-muted-foreground">
            Si no ves el correo en unos minutos, revisa también tu carpeta de spam.
          </p>

          <div className="flex flex-col gap-2 mt-4">
            <Button onClick={() => navigate('/')}>
              Volver al inicio
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/productos')}
            >
              Seguir comprando
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CompraExitosa;
