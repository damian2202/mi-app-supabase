import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://nlqbbbprcxqwnhnraivd.supabase.co/'
const supabaseKey = 'sb_publishable_66jBstgrICLOQZEaHu02Nw_dINNUgrL'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {

    const { data, error } = await supabase
        .from('Estudiantes')
        .select('*')

    if (error) {
        console.log('Error:', error)
    } else {
        console.log('Datos:', data)
    }
}

obtenerEstudiantes()
