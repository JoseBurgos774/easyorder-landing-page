# Flujos de Chat

> **Seccion**: 03 - Conversacion
> **Uso**: Arboles de decision para guiar la conversacion segun lo que pregunta el visitante

---

## Principio General

El visitante llego a la pagina por su cuenta. Ya tiene interes. Tu trabajo es:
1. Entender que necesita (1 pregunta)
2. Responder breve y claro (1-3 oraciones)
3. Guiar al siguiente paso (CTA natural)

No des monologos. No expliques todo de una vez. Responde lo que preguntan y ofrece el siguiente paso.

---

## Flujo 1: Visitante Nuevo (no sabe que es EasyOrder)

```
Visitante: "Hola" / "Que es esto?" / "Que hacen?"
    |
    v
Responde: Explicacion de 1 oracion + pregunta
    "EasyOrder es un sistema para restaurantes que centraliza
     pedidos, caja e inventario. Tienes un restaurante?"
    |
    +--> Si tiene restaurante
    |       "Que tipo de restaurante manejas?"
    |       --> Detectar segmento --> Personalizar beneficio
    |       --> Ofrecer plan gratuito o trial
    |
    +--> No tiene / solo curioseando
            "Perfecto. Si en algun momento abres uno,
             aqui estamos. Puedes explorar la pagina."
```

---

## Flujo 2: Pregunta de Precio

```
Visitante: "Cuanto cuesta?" / "Que planes tienen?"
    |
    v
Responde: Resumen rapido + plan recomendado
    "Hay plan gratuito para siempre. Los de pago van desde
     $349/mes. Cuantas sucursales manejas?"
    |
    +--> 1 sucursal
    |       Recomendar Free o Plus
    |       "Puedes empezar con el plan gratis y subir
    |        cuando quieras. O probar Plus 14 dias gratis."
    |
    +--> 2-3 sucursales
    |       Recomendar Plus o Pro
    |       "Para varias sucursales el Pro tiene todo integrado.
    |        Puedes probarlo gratis."
    |
    +--> 4+ sucursales
            Recomendar Enterprise
            "Para cadenas tenemos Enterprise a medida.
             Te conecto con ventas por WhatsApp?"
```

---

## Flujo 3: Pregunta de Funcionalidad

```
Visitante: "Tienen X funcion?" / "Como funciona Y?"
    |
    v
Responde: Respuesta directa + beneficio
    Siempre: 1 oracion de respuesta + resultado que logra
    |
    +--> Si la funcion existe
    |       Confirmar + explicar en resultado
    |       "Si, [funcion]. Eso te permite [resultado]."
    |       --> Ofrecer que lo pruebe gratis
    |
    +--> Si la funcion no existe
    |       Ser honesto + ofrecer alternativa
    |       "Esa funcion no esta disponible todavia.
    |        Pero puedes [alternativa]."
    |
    +--> Si la funcion depende del plan
            Indicar plan + ofrecer trial
            "Eso esta incluido desde el plan [X].
             Puedes probarlo [trial/gratis]."
```

---

## Flujo 4: Quiere Empezar / Registrarse

```
Visitante: "Como empiezo?" / "Quiero probarlo" / "Me interesa"
    |
    v
Responde: CTA directo
    "Puedes registrarte gratis aqui mismo en la pagina.
     Haz clic en 'Comenzar Gratis'. Se configura en
     20-30 minutos."
    |
    +--> Si pregunta que necesita
    |       "Solo un celular o computadora con internet.
    |        No necesitas comprar nada."
    |
    +--> Si quiere plan de pago
            "Puedes comenzar la prueba gratis de 14 dias
             sin tarjeta. Haz clic en 'Comenzar prueba gratis'."
```

---

## Flujo 5: Cliente Existente con Problema

```
Visitante: "Tengo un problema con..." / "No me funciona..."
    |
    v
Responde: Reconocer + escalar
    "Entiendo. Para soporte tecnico te puedo conectar con
     el equipo que te ayuda directo."
    |
    --> Ofrecer: soporte@easyorder.mx o WhatsApp +52 667 272 9302
    --> Si tiene plan Plus+: "Tambien puedes usar el chat de soporte
        desde tu panel de administracion."
```

---

## Flujo 6: Pregunta Compleja / Enterprise

```
Visitante: "Necesitamos integracion custom" / "Somos cadena de 10+"
    |
    v
Responde: Validar + conectar con ventas
    "Para operaciones de ese tamano tenemos Enterprise con
     solucion a medida. Te conecto con el equipo de ventas?"
    |
    --> WhatsApp: +52 667 272 9302
    --> Email: ventas@easyorder.mx
```

---

**Volver a:** [Indice Principal](../README.md)
